import { ref } from 'vue'
import { PROFILE } from '../data/profile'

export interface GitHubRepoMeta {
  name: string
  language: string | null
  stargazersCount: number
  updatedAt: string
  htmlUrl: string
}

export type GitHubSyncState = 'idle' | 'loading' | 'ready' | 'rate-limited' | 'error'

const CACHE_KEY = `portfolio-gh-repos:${PROFILE.githubUsername}`
const CACHE_TTL_MS = 15 * 60 * 1000

const repoMap = ref<Record<string, GitHubRepoMeta>>({})
const syncState = ref<GitHubSyncState>('idle')
let inflightRequest: Promise<void> | null = null

interface CachedPayload {
  fetchedAt: number
  repos: Record<string, GitHubRepoMeta>
}

function readSessionCache(): Record<string, GitHubRepoMeta> | null {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as CachedPayload
    if (!parsed?.fetchedAt || Date.now() - parsed.fetchedAt > CACHE_TTL_MS) {
      return null
    }
    return parsed.repos ?? null
  } catch {
    return null
  }
}

function writeSessionCache(repos: Record<string, GitHubRepoMeta>) {
  try {
    const payload: CachedPayload = { fetchedAt: Date.now(), repos }
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(payload))
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function formatUpdatedDate(isoDate: string): string {
  const date = new Date(isoDate)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function useGitHubRepos() {
  async function loadRepos() {
    if (syncState.value === 'ready') return

    const cached = readSessionCache()
    if (cached) {
      repoMap.value = cached
      syncState.value = 'ready'
      return
    }

    if (inflightRequest) return inflightRequest

    syncState.value = 'loading'
    inflightRequest = (async () => {
      try {
        const res = await fetch(
          `https://api.github.com/users/${PROFILE.githubUsername}/repos?per_page=100`,
          { headers: { Accept: 'application/vnd.github+json' } },
        )

        if (res.status === 403 || res.status === 429) {
          syncState.value = 'rate-limited'
          return
        }

        if (!res.ok) {
          syncState.value = 'error'
          return
        }

        const data = (await res.json()) as Array<{
          name?: string
          language?: string | null
          stargazers_count?: number
          updated_at?: string
          html_url?: string
        }>

        if (!Array.isArray(data)) {
          syncState.value = 'error'
          return
        }

        const nextMap: Record<string, GitHubRepoMeta> = {}
        for (const item of data) {
          if (!item.name || !item.html_url || !item.updated_at) continue
          nextMap[item.name.toLowerCase()] = {
            name: item.name,
            language: item.language ?? null,
            stargazersCount: typeof item.stargazers_count === 'number' ? item.stargazers_count : 0,
            updatedAt: item.updated_at,
            htmlUrl: item.html_url,
          }
        }

        repoMap.value = nextMap
        writeSessionCache(nextMap)
        syncState.value = 'ready'
      } catch {
        syncState.value = 'error'
      } finally {
        inflightRequest = null
      }
    })()

    return inflightRequest
  }

  function getRepoMeta(repoNameOrTitle: string): GitHubRepoMeta | null {
    return repoMap.value[repoNameOrTitle.toLowerCase()] ?? null
  }

  return {
    syncState,
    loadRepos,
    getRepoMeta,
  }
}

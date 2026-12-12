import { ref } from 'vue'
import { PROFILE } from '../data/profile'

export interface GitHubRepoMeta {
  fullName: string
  name: string
  owner: string
  language: string | null
  stargazersCount: number
  updatedAt: string
  htmlUrl: string
}

export type GitHubSyncState = 'idle' | 'loading' | 'ready' | 'rate-limited' | 'error'

const CACHE_KEY = `portfolio-gh-repos:v2:${PROFILE.githubUsername}`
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

export function extractRepoFullName(repoUrl: string): string | null {
  const match = repoUrl.match(/github\.com\/([^/]+\/[^/?#]+)/i)
  return match ? match[1].toLowerCase() : null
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
        const nextMap: Record<string, GitHubRepoMeta> = {}

        // Fetch both owned and collaborator repositories (`type=all`) with pagination guard
        for (let page = 1; page <= 3; page++) {
          const res = await fetch(
            `https://api.github.com/users/${PROFILE.githubUsername}/repos?type=all&per_page=100&page=${page}`,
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
            full_name?: string
            name?: string
            owner?: { login?: string }
            language?: string | null
            stargazers_count?: number
            updated_at?: string
            html_url?: string
          }>

          if (!Array.isArray(data)) {
            syncState.value = 'error'
            return
          }

          for (const item of data) {
            if (!item.full_name || !item.name || !item.html_url || !item.updated_at) continue
            const meta: GitHubRepoMeta = {
              fullName: item.full_name,
              name: item.name,
              owner: item.owner?.login ?? PROFILE.githubUsername,
              language: item.language ?? null,
              stargazersCount: typeof item.stargazers_count === 'number' ? item.stargazers_count : 0,
              updatedAt: item.updated_at,
              htmlUrl: item.html_url,
            }
            nextMap[item.full_name.toLowerCase()] = meta
          }

          if (data.length < 100) break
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

  function getRepoMeta(repoUrlOrName: string): GitHubRepoMeta | null {
    const fullName = extractRepoFullName(repoUrlOrName)
    if (fullName && repoMap.value[fullName]) {
      return repoMap.value[fullName]
    }
    const lower = repoUrlOrName.toLowerCase()
    return (
      repoMap.value[lower] ??
      Object.values(repoMap.value).find((r) => r.name.toLowerCase() === lower) ??
      null
    )
  }

  return {
    syncState,
    loadRepos,
    getRepoMeta,
  }
}

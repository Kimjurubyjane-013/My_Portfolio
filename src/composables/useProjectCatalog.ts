import { computed, ref } from 'vue'
import {
  ALL_PROJECTS,
  COLLABORATIVE_PROJECTS,
  FEATURED_PROJECTS,
  type ProjectItem,
} from '../data/projects'

export type ProjectTab = 'featured' | 'all' | 'collaborative'

export type ProjectFilterId =
  | 'all'
  | 'collaborative'
  | 'completed'
  | 'in-progress'
  | 'learning'
  | 'python'
  | 'javascript'
  | 'typescript'
  | 'ai-data'
  | 'systems-devops'
  | 'fullstack'
  | 'web-apps'

export interface ProjectFilterOption {
  id: ProjectFilterId
  label: string
}

export const PROJECT_FILTERS: ProjectFilterOption[] = [
  { id: 'all', label: 'All' },
  { id: 'collaborative', label: 'Collaborative' },
  { id: 'completed', label: 'Completed' },
  { id: 'in-progress', label: 'In Progress' },
  { id: 'learning', label: 'Learning' },
  { id: 'python', label: 'Python' },
  { id: 'javascript', label: 'JavaScript' },
  { id: 'typescript', label: 'TypeScript' },
  { id: 'ai-data', label: 'AI & Data' },
  { id: 'systems-devops', label: 'Systems & DevOps' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'web-apps', label: 'Web Apps' },
]

function matchesFilter(project: ProjectItem, filter: ProjectFilterId): boolean {
  switch (filter) {
    case 'all':
      return true
    case 'collaborative':
      return project.ownership === 'collaborative'
    case 'completed':
      return project.status === 'Completed'
    case 'in-progress':
      return project.status === 'In Progress'
    case 'learning':
      return project.status === 'Learning'
    case 'python':
      return project.technologies.some((t) => t.toLowerCase() === 'python')
    case 'javascript':
      return project.technologies.some((t) => t.toLowerCase() === 'javascript')
    case 'typescript':
      return project.technologies.some((t) => t.toLowerCase() === 'typescript')
    case 'ai-data':
    case 'systems-devops':
    case 'fullstack':
    case 'web-apps':
      return project.categories.includes(filter)
  }
}

function matchesSearch(project: ProjectItem, normalizedQuery: string): boolean {
  if (!normalizedQuery) return true
  if (project.title.toLowerCase().includes(normalizedQuery)) return true
  if (project.description.toLowerCase().includes(normalizedQuery)) return true
  if (project.repoOwner?.toLowerCase().includes(normalizedQuery)) return true
  if (project.technologies.some((t) => t.toLowerCase().includes(normalizedQuery))) return true
  return false
}

export function useProjectCatalog(initialTab: ProjectTab = 'featured') {
  const activeTab = ref<ProjectTab>(initialTab)
  const searchQuery = ref('')
  const selectedFilter = ref<ProjectFilterId>('all')

  const isFilteringAll = computed(
    () => searchQuery.value.trim().length > 0 || selectedFilter.value !== 'all',
  )

  const filteredProjects = computed<ProjectItem[]>(() => {
    const query = searchQuery.value.trim().toLowerCase()
    const pool = isFilteringAll.value
      ? ALL_PROJECTS
      : activeTab.value === 'featured'
        ? FEATURED_PROJECTS
        : activeTab.value === 'all'
          ? ALL_PROJECTS
          : COLLABORATIVE_PROJECTS

    return pool.filter(
      (project) => matchesFilter(project, selectedFilter.value) && matchesSearch(project, query),
    )
  })

  function clearSearch() {
    searchQuery.value = ''
  }

  function resetFilters() {
    searchQuery.value = ''
    selectedFilter.value = 'all'
  }

  return {
    activeTab,
    searchQuery,
    selectedFilter,
    isFilteringAll,
    filteredProjects,
    totalCatalogCount: ALL_PROJECTS.length,
    clearSearch,
    resetFilters,
  }
}

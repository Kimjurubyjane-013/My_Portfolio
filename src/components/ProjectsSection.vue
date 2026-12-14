<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Github, RotateCcw, Search, Star, X } from 'lucide-vue-next'
import {
  ALL_PROJECTS,
  COLLABORATIVE_PROJECTS,
  FEATURED_PROJECTS,
  type ProjectItem,
  type ProjectStatus,
} from '../data/projects'
import { PROJECT_FILTERS, useProjectCatalog } from '../composables/useProjectCatalog'
import { formatUpdatedDate, useGitHubRepos } from '../composables/useGitHubRepos'
import ProjectPreview from './ProjectPreview.vue'
import ProjectDetailModal from './ProjectDetailModal.vue'

const props = defineProps<{
  pageMode?: boolean
}>()

const emit = defineEmits<{
  (e: 'navigate', id: string): void
  (e: 'back'): void
}>()

const {
  activeTab,
  searchQuery,
  selectedFilter,
  isFilteringAll,
  filteredProjects,
  totalCatalogCount,
  clearSearch,
  resetFilters,
} = useProjectCatalog(props.pageMode ? 'all' : 'featured')

const { syncState, loadRepos, getRepoMeta } = useGitHubRepos()

const activeProject = ref<ProjectItem | null>(null)

onMounted(() => {
  void loadRepos()
})

function openDetails(project: ProjectItem) {
  activeProject.value = project
}

function closeDetails() {
  activeProject.value = null
}

function getStatusBadgeClass(status: ProjectStatus): string {
  switch (status) {
    case 'Completed':
      return 'border-[#A78BFA]/40 bg-[#A78BFA]/15 text-[#6D28D9] dark:text-[#C4A1FF]'
    case 'In Progress':
      return 'border-amber-500/35 bg-amber-500/15 text-amber-700 dark:text-amber-300'
    case 'Learning':
      return 'border-[#C084FC]/40 bg-[#C084FC]/15 text-[#7E22CE] dark:text-[#E0B7FF]'
  }
}

function getCardAccentBarClass(accent: ProjectItem['accent']): string {
  switch (accent) {
    case 'blue':
      return 'from-[#A78BFA] to-[#8B5CF6]'
    case 'violet':
      return 'from-[#C4A1FF] to-[#A78BFA]'
    case 'indigo':
      return 'from-[#C084FC] to-[#8B5CF6]'
    case 'sky':
      return 'from-[#E0B7FF] to-[#A78BFA]'
  }
}
</script>

<template>
  <section
    id="projects"
    :class="props.pageMode ? 'pt-24 pb-16 sm:pt-28 sm:pb-20 min-h-[calc(100vh-5rem)]' : 'py-10 sm:py-14'"
  >
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div v-if="props.pageMode" class="mb-5">
        <button
          type="button"
          @click="emit('back')"
          class="btn-fx inline-flex items-center gap-2 rounded-xl glass-card px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#302B40] dark:text-[#F8FAFC] hover:border-[#A78BFA]/60 hover:text-[#7C3AED] dark:hover:text-[#A78BFA] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
        >
          <ArrowLeft class="h-4 w-4" />
          <span>Back to Portfolio</span>
        </button>
      </div>
      <!-- Header + Gallery Tabs -->
      <div class="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div class="max-w-xl">
          <p class="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#7C3AED] dark:text-[#C4A1FF]">
            04 // Project Repository Gallery
          </p>
          <h2 class="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#302342] dark:text-[#FAF7FF]">
            Selected Work &amp; <span class="gradient-text">Repositories</span>
          </h2>
          <p class="mt-1.5 text-sm text-[#786A8C] dark:text-[#C6B9D8]">
            Select any project card to inspect its purpose, features, and grouped technology stack.
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-2 self-start sm:self-auto">
          <div class="inline-flex rounded-xl glass-card p-1">
            <button
              type="button"
              @click="activeTab = 'featured'; resetFilters()"
              class="rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
              :class="
                !isFilteringAll && activeTab === 'featured'
                  ? 'bg-gradient-to-r from-[#A78BFA] to-[#C084FC] dark:from-[#C4A1FF] dark:to-[#E0B7FF] text-white dark:text-[#171126] shadow-sm'
                  : 'text-[#786A8C] dark:text-[#C6B9D8] hover:bg-purple-100/70 dark:hover:bg-white/5'
              "
            >
              Featured ({{ FEATURED_PROJECTS.length }})
            </button>
            <button
              type="button"
              @click="activeTab = 'all'; resetFilters()"
              class="rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
              :class="
                !isFilteringAll && activeTab === 'all'
                  ? 'bg-gradient-to-r from-[#A78BFA] to-[#C084FC] dark:from-[#C4A1FF] dark:to-[#E0B7FF] text-white dark:text-[#171126] shadow-sm'
                  : 'text-[#786A8C] dark:text-[#C6B9D8] hover:bg-purple-100/70 dark:hover:bg-white/5'
              "
            >
              All Projects ({{ ALL_PROJECTS.length }})
            </button>
            <button
              type="button"
              @click="activeTab = 'collaborative'; resetFilters()"
              class="rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
              :class="
                !isFilteringAll && activeTab === 'collaborative'
                  ? 'bg-gradient-to-r from-[#A78BFA] to-[#C084FC] dark:from-[#C4A1FF] dark:to-[#E0B7FF] text-white dark:text-[#171126] shadow-sm'
                  : 'text-[#786A8C] dark:text-[#C6B9D8] hover:bg-purple-100/70 dark:hover:bg-white/5'
              "
            >
              Collaborative ({{ COLLABORATIVE_PROJECTS.length }})
            </button>
          </div>

          <button
            v-if="!props.pageMode"
            type="button"
            @click="emit('navigate', 'projects-page')"
            class="btn-fx btn-glow inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#A78BFA] dark:from-[#A78BFA] dark:to-[#93C5FD] px-3.5 py-2 text-xs font-semibold text-white dark:text-[#101827] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
          >
            <span>View All Projects</span>
            <ArrowRight class="h-3.5 w-3.5" />
          </button>

          <a
            href="https://github.com/kimjurubyjane-013?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 rounded-xl glass-card px-3 py-2 text-xs font-semibold text-slate-700 dark:text-[#F1F5F9] hover:border-blue-400/50 hover:text-blue-600 dark:hover:text-[#A78BFA] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <Github class="h-3.5 w-3.5" />
            <span>All Repos</span>
            <ExternalLink class="h-3 w-3 opacity-70" />
          </a>
        </div>
      </div>

      <!-- Search + Result Count + GitHub Sync Pill -->
      <div class="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div class="relative flex-1 max-w-md">
          <Search
            class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            v-model="searchQuery"
            type="search"
            aria-label="Search projects by name, technology, or description"
            placeholder="Search projects, tech (Python, Vue, Docker)..."
            class="w-full rounded-xl glass-card pl-9 pr-9 py-2 text-xs sm:text-sm text-slate-900 dark:text-[#F1F5F9] placeholder:text-slate-400 dark:placeholder:text-[#94A3B8]/60 focus:border-blue-400/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          />
          <button
            v-if="searchQuery"
            type="button"
            @click="clearSearch"
            aria-label="Clear project search"
            class="absolute right-2.5 top-1/2 -translate-y-1/2 flex h-5 w-5 items-center justify-center rounded-md text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
          >
            <X class="h-3.5 w-3.5" />
          </button>
        </div>

        <div class="flex flex-wrap items-center gap-2.5 text-xs text-slate-500 dark:text-[#94A3B8]">
          <span class="font-mono">
            Showing <strong class="text-slate-900 dark:text-[#F1F5F9]">{{ filteredProjects.length }}</strong>
            <template v-if="isFilteringAll"> of {{ totalCatalogCount }}</template>
            projects
          </span>

          <button
            v-if="isFilteringAll"
            type="button"
            @click="resetFilters"
            class="inline-flex items-center gap-1 rounded-lg border border-blue-400/30 bg-blue-500/10 px-2.5 py-1 text-[11px] font-semibold text-blue-700 dark:text-[#A78BFA] hover:border-blue-400/60 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <RotateCcw class="h-3 w-3" />
            <span>Reset</span>
          </button>

          <span
            v-if="syncState === 'ready'"
            class="hidden md:inline-flex items-center gap-1.5 rounded-full border border-blue-400/25 bg-blue-500/10 px-2.5 py-0.5 font-mono text-[10.5px] text-blue-700 dark:text-[#60A5FA]"
          >
            <span class="h-1.5 w-1.5 rounded-full bg-[#60A5FA]" />
            GitHub synced
          </span>
          <span
            v-else-if="syncState === 'loading'"
            class="hidden md:inline-flex items-center gap-1.5 rounded-full border border-blue-400/25 bg-blue-500/10 px-2.5 py-0.5 font-mono text-[10.5px] text-blue-700 dark:text-[#60A5FA]"
          >
            Syncing GitHub...
          </span>
        </div>
      </div>

      <!-- Compact Filter Chips -->
      <div
        class="mb-6 flex flex-wrap items-center gap-1.5"
        role="group"
        aria-label="Filter projects by status, language, or category"
      >
        <button
          v-for="filter in PROJECT_FILTERS"
          :key="filter.id"
          type="button"
          :aria-pressed="selectedFilter === filter.id"
          @click="selectedFilter = filter.id"
          class="rounded-lg px-2.5 py-1 text-[11.5px] font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          :class="
            selectedFilter === filter.id
              ? 'bg-[#A78BFA]/20 text-[#6D28D9] dark:text-[#E0B7FF] border border-[#A78BFA]/50 shadow-sm'
              : 'glass-card text-[#786A8C] dark:text-[#C6B9D8] hover:text-[#302342] dark:hover:text-[#FAF7FF] hover:border-[#A78BFA]/45'
          "
        >
          {{ filter.label }}
        </button>
      </div>

      <!-- Empty State -->
      <div
        v-if="filteredProjects.length === 0"
        class="glass-card rounded-2xl p-8 text-center"
      >
        <p class="font-display text-base font-semibold text-slate-900 dark:text-[#F1F5F9]">
          No matching projects found
        </p>
        <p class="mt-1 text-xs sm:text-sm text-slate-600 dark:text-[#94A3B8]">
          Try clearing your search query or switching to another category or status filter.
        </p>
        <button
          type="button"
          @click="resetFilters"
          class="btn-fx mt-4 inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-500 to-violet-500 px-4 py-2 text-xs font-semibold text-white cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          <RotateCcw class="h-3.5 w-3.5" />
          <span>Reset Filters</span>
        </button>
      </div>

      <!-- UNO-Inspired Layered Interactive Card Deck (3 / 2 / 1 columns) -->
      <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <article
          v-for="project in filteredProjects"
          :key="project.id"
          tabindex="0"
          role="button"
          :aria-label="`Explore ${project.title} project details`"
          @click="openDetails(project)"
          @keydown.enter.prevent="openDetails(project)"
          @keydown.space.prevent="openDetails(project)"
          class="group relative glass-card rounded-2xl p-2 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:border-[#A78BFA]/60 hover:shadow-[0_20px_44px_-16px_rgba(167,139,250,0.28)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
        >
          <!-- Layered Inner Card Frame -->
          <div class="relative flex flex-1 flex-col justify-between rounded-xl border border-purple-200/70 dark:border-[#C4A1FF]/20 bg-[#F8F2FF]/65 dark:bg-[#211833]/85 p-3 sm:p-3.5 overflow-hidden">
            <!-- Top Accent Stripe -->
            <div
              class="absolute inset-x-0 top-0 h-1 bg-gradient-to-r"
              :class="getCardAccentBarClass(project.accent)"
              aria-hidden="true"
            />

            <div>
              <!-- Card Corner Header: Category Label + Status -->
              <div class="mb-2.5 flex items-center justify-between gap-2 pt-0.5">
                <span class="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-600 dark:text-[#94A3B8]">
                  {{ project.categoryLabel }}
                </span>
                <span
                  class="inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold"
                  :class="getStatusBadgeClass(project.status)"
                >
                  <span class="h-1.5 w-1.5 rounded-full bg-current" />
                  {{ project.status }}
                </span>
              </div>

              <!-- 16:9 Project Thumbnail -->
              <ProjectPreview
                :visual="project.visual"
                :thumbnail-url="project.thumbnailUrl"
                :title="project.title"
              />

              <!-- Title + Collaborative Attribution -->
              <div class="mt-3">
                <h3 class="font-display text-sm sm:text-base font-bold leading-snug text-slate-950 dark:text-[#F1F5F9] group-hover:text-blue-600 dark:group-hover:text-[#60A5FA] transition-colors break-words">
                  {{ project.title }}
                </h3>
                <p
                  v-if="project.ownership === 'collaborative'"
                  class="mt-0.5 font-mono text-[10px] text-violet-700 dark:text-[#A78BFA]"
                >
                  Collaborative · Owner: {{ project.repoOwner }}
                </p>
              </div>

              <!-- Concise Description -->
              <p class="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-[#94A3B8] line-clamp-2">
                {{ project.description }}
              </p>

              <!-- Compact Tech Tags -->
              <div class="mt-2.5 flex flex-wrap gap-1">
                <span
                  v-for="tech in project.technologies.slice(0, 4)"
                  :key="tech"
                  class="rounded border border-slate-200/80 dark:border-slate-700/60 bg-slate-100/80 dark:bg-[#182238]/70 px-1.5 py-0.5 font-mono text-[10px] font-medium text-slate-700 dark:text-slate-300"
                >
                  {{ tech }}
                </span>
              </div>

              <!-- Live GitHub Metadata (only when API succeeds) -->
              <div
                v-if="getRepoMeta(project.repoUrl)"
                class="mt-2.5 flex items-center gap-3 font-mono text-[10.5px] text-slate-500 dark:text-[#94A3B8]"
              >
                <span v-if="getRepoMeta(project.repoUrl)?.language">
                  {{ getRepoMeta(project.repoUrl)?.language }}
                </span>
                <span class="inline-flex items-center gap-1">
                  <Star class="h-3 w-3 text-amber-400" />
                  {{ getRepoMeta(project.repoUrl)?.stargazersCount }}
                </span>
                <span>
                  Updated {{ formatUpdatedDate(getRepoMeta(project.repoUrl)!.updatedAt) }}
                </span>
              </div>
            </div>

            <!-- Card Footer: Explore Cue + Direct External Links -->
            <div class="mt-3 pt-2.5 border-t border-slate-200/70 dark:border-slate-700/50 flex items-center justify-between gap-2">
              <span class="inline-flex items-center gap-1 text-xs font-semibold text-[#7C3AED] dark:text-[#C4A1FF] group-hover:translate-x-0.5 transition-transform">
                <span>Explore Project</span>
                <ArrowUpRight class="h-3.5 w-3.5" />
              </span>

              <div class="flex items-center gap-1.5" @click.stop>
                <a
                  :href="project.repoUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  :aria-label="`${project.title} GitHub repository`"
                  class="inline-flex h-7 items-center gap-1 rounded-lg border border-purple-200/80 dark:border-[#C4A1FF]/25 bg-white/80 dark:bg-[#34264F]/80 px-2 text-[11px] font-semibold text-[#302342] dark:text-[#FAF7FF] hover:border-[#A78BFA] hover:text-[#7C3AED] dark:hover:text-[#E0B7FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
                >
                  <Github class="h-3 w-3" />
                  <span>Code</span>
                </a>

                <a
                  v-if="project.liveUrl"
                  :href="project.liveUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  :aria-label="`${project.title} live demo`"
                  class="inline-flex h-7 items-center gap-1 rounded-lg bg-gradient-to-r from-[#A78BFA] to-[#C084FC] dark:from-[#C4A1FF] dark:to-[#E0B7FF] px-2 text-[11px] font-semibold text-white dark:text-[#171126] hover:brightness-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
                >
                  <ExternalLink class="h-3 w-3" />
                  <span>Demo</span>
                </a>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>

    <ProjectDetailModal
      :project="activeProject"
      :repo-meta="activeProject ? getRepoMeta(activeProject.repoUrl) : null"
      @close="closeDetails"
    />
  </section>
</template>

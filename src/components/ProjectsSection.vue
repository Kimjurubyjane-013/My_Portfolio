<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { ExternalLink, Github, Info, RotateCcw, Search, Star, X } from 'lucide-vue-next'
import {
  COLLABORATIVE_PROJECTS,
  FEATURED_PROJECTS,
  MORE_PROJECTS,
  type ProjectItem,
  type ProjectStatus,
} from '../data/projects'
import { PROJECT_FILTERS, useProjectCatalog } from '../composables/useProjectCatalog'
import { formatUpdatedDate, useGitHubRepos } from '../composables/useGitHubRepos'
import ProjectPreview from './ProjectPreview.vue'
import ProjectDetailModal from './ProjectDetailModal.vue'

const {
  activeTab,
  searchQuery,
  selectedFilter,
  isFilteringAll,
  filteredProjects,
  totalCatalogCount,
  clearSearch,
  resetFilters,
} = useProjectCatalog()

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
      return 'border-emerald-500/35 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
    case 'In Progress':
      return 'border-amber-500/35 bg-amber-500/15 text-amber-700 dark:text-amber-300'
    case 'Learning':
      return 'border-teal-500/35 bg-teal-500/15 text-teal-700 dark:text-teal-300'
  }
}
</script>

<template>
  <section id="projects" class="py-10 sm:py-14">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <!-- Header + Featured / More Switcher -->
      <div class="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div class="max-w-xl">
          <p class="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600 dark:text-[#00D084]">
            04 // Featured Projects
          </p>
          <h2 class="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-[#F4F7F4]">
            Selected Work &amp; <span class="gradient-text">Repositories</span>
          </h2>
          <p class="mt-1.5 text-sm text-slate-600 dark:text-[#A4B2A8]">
            Verified GitHub repositories with search, filtering, and project architecture highlights.
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-2 self-start sm:self-auto">
          <!-- Featured / More Projects Tab (active when not searching/filtering across all) -->
          <div class="inline-flex rounded-xl glass-card p-1">
            <button
              type="button"
              @click="activeTab = 'featured'; resetFilters()"
              class="rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              :class="
                !isFilteringAll && activeTab === 'featured'
                  ? 'bg-gradient-to-r from-[#00D084] to-[#39E6A1] text-[#080B09] shadow-sm'
                  : 'text-slate-600 dark:text-[#A4B2A8] hover:bg-slate-200/60 dark:hover:bg-white/5'
              "
            >
              Featured ({{ FEATURED_PROJECTS.length }})
            </button>
            <button
              type="button"
              @click="activeTab = 'more'; resetFilters()"
              class="rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              :class="
                !isFilteringAll && activeTab === 'more'
                  ? 'bg-gradient-to-r from-[#00D084] to-[#39E6A1] text-[#080B09] shadow-sm'
                  : 'text-slate-600 dark:text-[#A4B2A8] hover:bg-slate-200/60 dark:hover:bg-white/5'
              "
            >
              More ({{ MORE_PROJECTS.length }})
            </button>
            <button
              type="button"
              @click="activeTab = 'collaborative'; resetFilters()"
              class="rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              :class="
                !isFilteringAll && activeTab === 'collaborative'
                  ? 'bg-gradient-to-r from-[#00D084] to-[#39E6A1] text-[#080B09] shadow-sm'
                  : 'text-slate-600 dark:text-[#A4B2A8] hover:bg-slate-200/60 dark:hover:bg-white/5'
              "
            >
              Collab ({{ COLLABORATIVE_PROJECTS.length }})
            </button>
          </div>

          <a
            href="https://github.com/kimjurubyjane-013?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 rounded-xl glass-card px-3 py-2 text-xs font-semibold text-slate-700 dark:text-[#F4F7F4] hover:border-emerald-400/50 hover:text-emerald-600 dark:hover:text-[#39E6A1] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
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
            class="w-full rounded-xl glass-card pl-9 pr-9 py-2 text-xs sm:text-sm text-slate-900 dark:text-[#F4F7F4] placeholder:text-slate-400 dark:placeholder:text-[#A4B2A8]/60 focus:border-emerald-400/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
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

        <div class="flex flex-wrap items-center gap-2.5 text-xs text-slate-500 dark:text-[#A4B2A8]">
          <span class="font-mono">
            Showing <strong class="text-slate-900 dark:text-[#F4F7F4]">{{ filteredProjects.length }}</strong>
            <template v-if="isFilteringAll"> of {{ totalCatalogCount }}</template>
            projects
          </span>

          <button
            v-if="isFilteringAll"
            type="button"
            @click="resetFilters"
            class="inline-flex items-center gap-1 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:text-[#39E6A1] hover:border-emerald-400/60 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <RotateCcw class="h-3 w-3" />
            <span>Reset</span>
          </button>

          <span
            v-if="syncState === 'ready'"
            class="hidden md:inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10.5px] text-emerald-700 dark:text-[#39E6A1]"
          >
            <span class="h-1.5 w-1.5 rounded-full bg-[#00D084]" />
            GitHub synced
          </span>
          <span
            v-else-if="syncState === 'loading'"
            class="hidden md:inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10.5px] text-emerald-700 dark:text-[#39E6A1]"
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
          class="rounded-lg px-2.5 py-1 text-[11.5px] font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          :class="
            selectedFilter === filter.id
              ? 'bg-emerald-500/15 text-emerald-700 dark:text-[#39E6A1] border border-emerald-500/45 shadow-sm'
              : 'glass-card text-slate-600 dark:text-[#A4B2A8] hover:text-slate-950 dark:hover:text-[#F4F7F4] hover:border-emerald-400/35'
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
        <p class="font-display text-base font-semibold text-slate-900 dark:text-[#F4F7F4]">
          No matching projects found
        </p>
        <p class="mt-1 text-xs sm:text-sm text-slate-600 dark:text-[#A4B2A8]">
          Try clearing your search query or switching to another category or status filter.
        </p>
        <button
          type="button"
          @click="resetFilters"
          class="btn-fx mt-4 inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#00D084] to-[#39E6A1] px-4 py-2 text-xs font-semibold text-[#080B09] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        >
          <RotateCcw class="h-3.5 w-3.5" />
          <span>Reset Filters</span>
        </button>
      </div>

      <!-- Compact Responsive 3 / 2 / 1 Column Projects Grid -->
      <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <article
          v-for="project in filteredProjects"
          :key="project.id"
          class="group glass-card rounded-2xl p-3.5 sm:p-4 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400/40"
        >
          <div>
            <!-- 16:9 Project Thumbnail -->
            <ProjectPreview
              :visual="project.visual"
              :thumbnail-url="project.thumbnailUrl"
              :title="project.title"
            />

            <!-- Title & Status -->
            <div class="mt-3 flex items-start justify-between gap-2">
              <div class="min-w-0">
                <h3 class="font-display text-sm sm:text-base font-bold leading-snug text-slate-950 dark:text-[#F4F7F4] group-hover:text-emerald-600 dark:group-hover:text-[#39E6A1] transition-colors break-words">
                  {{ project.title }}
                </h3>
                <p
                  v-if="project.ownership === 'collaborative'"
                  class="mt-0.5 font-mono text-[10px] text-emerald-700 dark:text-[#39E6A1]"
                >
                  Collaborative · Owner: {{ project.repoOwner }}
                </p>
              </div>
              <span
                class="inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold"
                :class="getStatusBadgeClass(project.status)"
              >
                <span class="h-1.5 w-1.5 rounded-full bg-current" />
                {{ project.status }}
              </span>
            </div>

            <!-- Concise Short Description -->
            <p class="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-[#A4B2A8] line-clamp-2">
              {{ project.description }}
            </p>

            <!-- Compact Tech Tags -->
            <div class="mt-2.5 flex flex-wrap gap-1">
              <span
                v-for="tech in project.technologies.slice(0, 4)"
                :key="tech"
                class="rounded border border-slate-200/80 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] font-medium text-slate-700 dark:text-slate-300"
              >
                {{ tech }}
              </span>
            </div>

            <!-- Live GitHub Metadata (only when API succeeds) -->
            <div
              v-if="getRepoMeta(project.repoUrl)"
              class="mt-2.5 flex items-center gap-3 font-mono text-[10.5px] text-slate-500 dark:text-[#A4B2A8]"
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

          <!-- Consistent Action Buttons -->
          <div class="mt-3 pt-2.5 border-t border-slate-200/70 dark:border-white/10 flex flex-wrap items-center gap-2">
            <button
              type="button"
              @click="openDetails(project)"
              class="btn-fx inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-2.5 text-xs font-semibold text-emerald-700 dark:text-[#39E6A1] hover:border-emerald-400/70 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <Info class="h-3.5 w-3.5" />
              <span>Details</span>
            </button>

            <a
              :href="project.repoUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-fx inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-slate-300/80 dark:border-white/15 bg-white/70 dark:bg-white/[0.04] px-2.5 text-xs font-semibold text-slate-800 dark:text-[#F4F7F4] hover:border-emerald-400/60 hover:text-emerald-600 dark:hover:text-[#39E6A1] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <Github class="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>

            <a
              v-if="project.liveUrl"
              :href="project.liveUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-fx btn-glow inline-flex h-8 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#00D084] to-[#39E6A1] px-2.5 text-xs font-semibold text-[#080B09] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <ExternalLink class="h-3.5 w-3.5" />
              <span>Live Demo</span>
            </a>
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

<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  CheckCircle2,
  Clock,
  Code2,
  Compass,
  ExternalLink,
  Github,
  Layers,
  Star,
  X,
} from 'lucide-vue-next'
import type { ProjectItem, ProjectStatus } from '../data/projects'
import { formatUpdatedDate, type GitHubRepoMeta } from '../composables/useGitHubRepos'
import { useModalFocus } from '../composables/useModalFocus'
import ProjectPreview from './ProjectPreview.vue'

const props = defineProps<{
  project: ProjectItem | null
  repoMeta: GitHubRepoMeta | null
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const modalRef = ref<HTMLElement | null>(null)
const closeButtonRef = ref<HTMLButtonElement | null>(null)

useModalFocus(
  () => Boolean(props.project),
  modalRef,
  closeButtonRef,
  () => emit('close'),
)

const statusBadgeClass = computed(() => {
  const status: ProjectStatus | undefined = props.project?.status
  switch (status) {
    case 'Completed':
      return 'border-blue-400/35 bg-blue-500/15 text-blue-700 dark:text-[#60A5FA]'
    case 'In Progress':
      return 'border-amber-500/35 bg-amber-500/15 text-amber-700 dark:text-amber-300'
    default:
      return 'border-violet-400/35 bg-violet-500/15 text-violet-700 dark:text-[#A78BFA]'
  }
})

const groupedStackEntries = computed(() => {
  const groups = props.project?.techGroups
  if (!groups) return []
  const entries: { label: string; items: string[] }[] = []
  if (groups.languages?.length) entries.push({ label: 'Programming Languages', items: groups.languages })
  if (groups.frameworks?.length) entries.push({ label: 'Frameworks & Libraries', items: groups.frameworks })
  if (groups.databases?.length) entries.push({ label: 'Databases', items: groups.databases })
  if (groups.aiMl?.length) entries.push({ label: 'AI / ML Technologies', items: groups.aiMl })
  if (groups.cloud?.length) entries.push({ label: 'Cloud & Infrastructure', items: groups.cloud })
  if (groups.tools?.length) entries.push({ label: 'Tools & Platforms', items: groups.tools })
  return entries
})
</script>

<template>
  <teleport to="body">
    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="project"
        class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-4"
        role="dialog"
        aria-modal="true"
        :aria-label="`${project.title} project details`"
        @click.self="emit('close')"
      >
        <div
          ref="modalRef"
          class="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-3xl glass-card p-5 sm:p-6 shadow-2xl border border-blue-400/25"
        >
          <!-- Header -->
          <div class="flex items-start justify-between gap-4 mb-4">
            <div class="space-y-1.5 min-w-0">
              <div class="flex flex-wrap items-center gap-2">
                <span
                  class="rounded-full border border-slate-300/80 dark:border-slate-700/70 bg-slate-100/80 dark:bg-[#182238] px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:text-[#94A3B8]"
                >
                  {{ project.categoryLabel }}
                </span>

                <span
                  class="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold"
                  :class="statusBadgeClass"
                >
                  <span class="h-1.5 w-1.5 rounded-full bg-current" />
                  {{ project.status }}
                </span>

                <span
                  v-if="repoMeta?.language"
                  class="inline-flex items-center gap-1 rounded-full border border-slate-200/80 dark:border-slate-700/60 bg-slate-100/80 dark:bg-[#182238] px-2.5 py-0.5 font-mono text-[11px] text-slate-700 dark:text-slate-300"
                >
                  <Code2 class="h-3 w-3 text-blue-500 dark:text-[#60A5FA]" />
                  {{ repoMeta.language }}
                </span>

                <span
                  v-if="repoMeta"
                  class="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500 dark:text-[#94A3B8]"
                >
                  <Star class="h-3 w-3 text-amber-400" />
                  {{ repoMeta.stargazersCount }}
                </span>

                <span
                  v-if="repoMeta?.updatedAt"
                  class="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500 dark:text-[#94A3B8]"
                >
                  <Clock class="h-3 w-3 text-violet-400" />
                  Updated {{ formatUpdatedDate(repoMeta.updatedAt) }}
                </span>
              </div>

              <h3 class="font-display text-xl sm:text-2xl font-bold text-slate-950 dark:text-[#F1F5F9] break-words">
                {{ project.title }}
              </h3>
              <p
                v-if="project.ownership === 'collaborative'"
                class="font-mono text-xs text-violet-700 dark:text-[#A78BFA]"
              >
                {{ project.contributionNote || 'Collaborative Project' }} · Owner: {{ project.repoOwner }}
              </p>
            </div>

            <button
              ref="closeButtonRef"
              type="button"
              @click="emit('close')"
              class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700/70 bg-white/70 dark:bg-[#182238] text-slate-700 dark:text-[#F1F5F9] hover:border-blue-400 hover:text-blue-500 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              aria-label="Close project details"
            >
              <X class="h-5 w-5" />
            </button>
          </div>

          <!-- 16:9 Project Visual -->
          <ProjectPreview
            :visual="project.visual"
            :thumbnail-url="project.thumbnailUrl"
            :title="project.title"
          />

          <!-- Project Overview -->
          <p class="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
            {{ project.description }}
          </p>

          <!-- Purpose & Problem (when verified) -->
          <div
            v-if="project.purpose"
            class="mt-4 rounded-2xl border border-slate-200/80 dark:border-slate-700/60 bg-white/60 dark:bg-[#182238]/65 p-4 space-y-2"
          >
            <h4 class="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-600 dark:text-[#60A5FA]">
              <Compass class="h-3.5 w-3.5" />
              <span>Purpose &amp; Problem</span>
            </h4>
            <p class="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-200">
              <strong class="text-slate-900 dark:text-[#F1F5F9]">Problem:</strong> {{ project.purpose.problem }}
            </p>
            <p class="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-200">
              <strong class="text-slate-900 dark:text-[#F1F5F9]">Objective:</strong> {{ project.purpose.objective }}
            </p>
            <p class="text-xs text-slate-500 dark:text-[#94A3B8]">
              <strong class="text-slate-700 dark:text-slate-300">Intended Use:</strong> {{ project.purpose.audience }}
            </p>
          </div>

          <!-- Features -->
          <div class="mt-4">
            <h4 class="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-600 dark:text-[#60A5FA]">
              Key Features &amp; Capabilities
            </h4>
            <ul class="mt-2 space-y-1.5">
              <li
                v-for="item in project.highlights"
                :key="item"
                class="flex items-start gap-2 text-xs sm:text-sm text-slate-600 dark:text-[#94A3B8]"
              >
                <CheckCircle2 class="h-4 w-4 shrink-0 text-blue-500 dark:text-[#60A5FA] mt-0.5" />
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>

          <!-- Grouped Technology Stack -->
          <div class="mt-4">
            <h4 class="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-600 dark:text-[#A78BFA]">
              <Layers class="h-3.5 w-3.5" />
              <span>Technology Stack</span>
            </h4>

            <div v-if="groupedStackEntries.length" class="mt-2.5 grid gap-2.5 sm:grid-cols-2">
              <div
                v-for="group in groupedStackEntries"
                :key="group.label"
                class="rounded-xl border border-slate-200/80 dark:border-slate-700/60 bg-white/60 dark:bg-[#182238]/60 p-3"
              >
                <p class="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500 dark:text-[#94A3B8]">
                  {{ group.label }}
                </p>
                <div class="mt-1.5 flex flex-wrap gap-1.5">
                  <span
                    v-for="tech in group.items"
                    :key="tech"
                    class="rounded-md border border-slate-200/80 dark:border-slate-700/60 bg-slate-100/80 dark:bg-[#121A2B] px-2 py-0.5 font-mono text-[11px] font-medium text-slate-800 dark:text-[#F1F5F9]"
                  >
                    {{ tech }}
                  </span>
                </div>
              </div>
            </div>

            <div v-else class="mt-2 flex flex-wrap gap-1.5">
              <span
                v-for="tech in project.technologies"
                :key="tech"
                class="rounded-lg border border-slate-200/80 dark:border-slate-700/60 bg-slate-100/80 dark:bg-[#182238] px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:text-[#F1F5F9]"
              >
                {{ tech }}
              </span>
            </div>
          </div>

          <!-- Action Links -->
          <div class="mt-5 pt-4 border-t border-slate-200/70 dark:border-slate-700/50 flex flex-wrap items-center gap-3">
            <a
              :href="repoMeta?.htmlUrl || project.repoUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-fx inline-flex items-center gap-2 rounded-xl border border-slate-300/80 dark:border-slate-700/70 bg-white/70 dark:bg-[#182238] px-4 py-2 text-xs sm:text-sm font-semibold text-slate-800 dark:text-[#F1F5F9] hover:border-blue-400/60 hover:text-blue-600 dark:hover:text-[#A78BFA] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <Github class="h-4 w-4" />
              <span>View on GitHub</span>
            </a>

            <a
              v-if="project.liveUrl"
              :href="project.liveUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-fx btn-glow inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-500 px-4 py-2 text-xs sm:text-sm font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <ExternalLink class="h-4 w-4" />
              <span>Live Demo</span>
            </a>
          </div>
        </div>
      </div>
    </transition>
  </teleport>
</template>

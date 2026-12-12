<script setup lang="ts">
import { computed, ref } from 'vue'
import { CheckCircle2, Clock, Code2, ExternalLink, Github, Star, X } from 'lucide-vue-next'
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
      return 'border-emerald-500/35 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
    case 'In Progress':
      return 'border-amber-500/35 bg-amber-500/15 text-amber-700 dark:text-amber-300'
    default:
      return 'border-teal-500/35 bg-teal-500/15 text-teal-700 dark:text-teal-300'
  }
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
          class="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-3xl glass-card p-5 sm:p-6 shadow-2xl border border-emerald-500/25"
        >
          <!-- Header -->
          <div class="flex items-start justify-between gap-4 mb-4">
            <div class="space-y-1.5 min-w-0">
              <div class="flex flex-wrap items-center gap-2">
                <span
                  class="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold"
                  :class="statusBadgeClass"
                >
                  <span class="h-1.5 w-1.5 rounded-full bg-current" />
                  {{ project.status }}
                </span>

                <span
                  v-if="repoMeta?.language"
                  class="inline-flex items-center gap-1 rounded-full border border-slate-200/80 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-slate-700 dark:text-slate-300"
                >
                  <Code2 class="h-3 w-3 text-emerald-500" />
                  {{ repoMeta.language }}
                </span>

                <span
                  v-if="repoMeta"
                  class="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500 dark:text-slate-400"
                >
                  <Star class="h-3 w-3 text-amber-400" />
                  {{ repoMeta.stargazersCount }}
                </span>

                <span
                  v-if="repoMeta?.updatedAt"
                  class="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500 dark:text-slate-400"
                >
                  <Clock class="h-3 w-3 text-teal-400" />
                  Updated {{ formatUpdatedDate(repoMeta.updatedAt) }}
                </span>
              </div>

              <h3 class="font-display text-xl sm:text-2xl font-bold text-slate-950 dark:text-[#F4F7F4] break-words">
                {{ project.title }}
              </h3>
              <p
                v-if="project.ownership === 'collaborative'"
                class="font-mono text-xs text-emerald-700 dark:text-[#39E6A1]"
              >
                {{ project.contributionNote || 'Collaborative Project' }} · Owner: {{ project.repoOwner }}
              </p>
            </div>

            <button
              ref="closeButtonRef"
              type="button"
              @click="emit('close')"
              class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 dark:border-white/15 bg-white/70 dark:bg-white/5 text-slate-700 dark:text-[#F4F7F4] hover:border-emerald-400 hover:text-emerald-500 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              aria-label="Close project details"
            >
              <X class="h-5 w-5" />
            </button>
          </div>

          <!-- 16:9 Visual / Screenshot -->
          <ProjectPreview
            :visual="project.visual"
            :thumbnail-url="project.thumbnailUrl"
            :title="project.title"
          />

          <!-- Description -->
          <p class="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
            {{ project.description }}
          </p>

          <!-- Verified Main Features -->
          <div class="mt-4">
            <h4 class="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-600 dark:text-[#00D084]">
              Key Highlights
            </h4>
            <ul class="mt-2 space-y-1.5">
              <li
                v-for="item in project.highlights"
                :key="item"
                class="flex items-start gap-2 text-xs sm:text-sm text-slate-600 dark:text-[#A4B2A8]"
              >
                <CheckCircle2 class="h-4 w-4 shrink-0 text-emerald-500 dark:text-[#00D084] mt-0.5" />
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>

          <!-- Technology Stack -->
          <div class="mt-4">
            <h4 class="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-600 dark:text-[#00D084]">
              Technology Stack
            </h4>
            <div class="mt-2 flex flex-wrap gap-1.5">
              <span
                v-for="tech in project.technologies"
                :key="tech"
                class="rounded-lg border border-slate-200/80 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.04] px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:text-[#F4F7F4]"
              >
                {{ tech }}
              </span>
            </div>
          </div>

          <!-- Action Links -->
          <div class="mt-5 pt-4 border-t border-slate-200/70 dark:border-white/10 flex flex-wrap items-center gap-3">
            <a
              :href="repoMeta?.htmlUrl || project.repoUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-fx inline-flex items-center gap-2 rounded-xl border border-slate-300/80 dark:border-white/15 bg-white/70 dark:bg-white/[0.04] px-4 py-2 text-xs sm:text-sm font-semibold text-slate-800 dark:text-[#F4F7F4] hover:border-emerald-400/60 hover:text-emerald-600 dark:hover:text-[#39E6A1] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <Github class="h-4 w-4" />
              <span>View on GitHub</span>
            </a>

            <a
              v-if="project.liveUrl"
              :href="project.liveUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-fx btn-glow inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00D084] to-[#39E6A1] px-4 py-2 text-xs sm:text-sm font-semibold text-[#080B09] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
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

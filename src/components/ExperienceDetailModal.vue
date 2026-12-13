<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  Award,
  Building2,
  Calendar,
  CheckCircle2,
  Compass,
  ExternalLink,
  Globe,
  X,
} from 'lucide-vue-next'
import type { ExperienceCardItem, ExperienceStatus } from '../data/experience'
import { useModalFocus } from '../composables/useModalFocus'

const props = defineProps<{
  item: ExperienceCardItem | null
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const modalRef = ref<HTMLElement | null>(null)
const closeButtonRef = ref<HTMLButtonElement | null>(null)

useModalFocus(
  () => Boolean(props.item),
  modalRef,
  closeButtonRef,
  () => emit('close'),
)

const statusBadgeClass = computed(() => {
  const status: ExperienceStatus | undefined = props.item?.status
  switch (status) {
    case 'Completed':
      return 'border-blue-400/35 bg-blue-500/15 text-blue-700 dark:text-[#60A5FA]'
    case 'Joined / In Progress':
      return 'border-amber-500/35 bg-amber-500/15 text-amber-700 dark:text-amber-300'
    case 'Selected':
    case 'Participated':
    default:
      return 'border-violet-400/35 bg-violet-500/15 text-violet-700 dark:text-[#A78BFA]'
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
        v-if="item"
        class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-4"
        role="dialog"
        aria-modal="true"
        :aria-label="`${item.title} experience details`"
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
                  {{ item.categoryLabel }}
                </span>

                <span
                  class="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold"
                  :class="statusBadgeClass"
                >
                  <span class="h-1.5 w-1.5 rounded-full bg-current" />
                  {{ item.status }}
                </span>
              </div>

              <h3 class="font-display text-xl sm:text-2xl font-bold text-slate-950 dark:text-[#F1F5F9] break-words">
                {{ item.title }}
              </h3>

              <p class="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-blue-600 dark:text-[#60A5FA]">
                <Building2 class="h-4 w-4 shrink-0" />
                <span>{{ item.organization }}</span>
              </p>

              <div
                v-if="item.dateOrDuration || item.engagement"
                class="flex flex-wrap gap-x-4 gap-y-1 pt-0.5 text-xs text-slate-500 dark:text-[#94A3B8]"
              >
                <span v-if="item.dateOrDuration" class="inline-flex items-center gap-1.5">
                  <Calendar class="h-3.5 w-3.5 text-blue-500 dark:text-[#60A5FA]" />
                  {{ item.dateOrDuration }}
                </span>
                <span v-if="item.engagement" class="inline-flex items-center gap-1.5">
                  <Globe class="h-3.5 w-3.5 text-violet-500 dark:text-[#A78BFA]" />
                  {{ item.engagement }}
                </span>
              </div>
            </div>

            <button
              ref="closeButtonRef"
              type="button"
              @click="emit('close')"
              class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700/70 bg-white/70 dark:bg-[#182238] text-slate-700 dark:text-[#F1F5F9] hover:border-blue-400 hover:text-blue-500 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              aria-label="Close experience details"
            >
              <X class="h-5 w-5" />
            </button>
          </div>

          <!-- Optional Evidence / Poster / Certificate Preview -->
          <div
            v-if="item.imageUrl"
            class="mb-4 overflow-hidden rounded-2xl border border-slate-200/80 dark:border-slate-700/60 bg-slate-100/90 dark:bg-[#0D1220] p-2 flex items-center justify-center"
          >
            <img
              :src="item.imageUrl"
              :alt="item.imageAlt || item.title"
              class="max-h-[48vh] w-auto max-w-full rounded-xl object-contain object-center"
            />
          </div>

          <!-- Summary & Purpose -->
          <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
            {{ item.summary }}
          </p>

          <div
            v-if="item.purpose"
            class="mt-4 rounded-2xl border border-slate-200/80 dark:border-slate-700/60 bg-white/60 dark:bg-[#182238]/65 p-4"
          >
            <h4 class="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-600 dark:text-[#60A5FA]">
              <Compass class="h-3.5 w-3.5" />
              <span>Purpose &amp; Learning Objective</span>
            </h4>
            <p class="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-200">
              {{ item.purpose }}
            </p>
          </div>

          <!-- Activities -->
          <div class="mt-4">
            <h4 class="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-600 dark:text-[#60A5FA]">
              Activities &amp; Deliverables
            </h4>
            <ul class="mt-2 space-y-1.5">
              <li
                v-for="act in item.activities"
                :key="act"
                class="flex items-start gap-2 text-xs sm:text-sm text-slate-600 dark:text-[#94A3B8]"
              >
                <CheckCircle2 class="h-4 w-4 shrink-0 text-blue-500 dark:text-[#60A5FA] mt-0.5" />
                <span>{{ act }}</span>
              </li>
            </ul>
          </div>

          <!-- Verified Results / Achievements -->
          <div v-if="item.achievements?.length" class="mt-4">
            <h4 class="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-600 dark:text-[#A78BFA]">
              Verified Results &amp; Recognition
            </h4>
            <ul class="mt-2 space-y-1.5">
              <li
                v-for="ach in item.achievements"
                :key="ach"
                class="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-[#F1F5F9]"
              >
                <Award class="h-4 w-4 shrink-0 text-violet-500 dark:text-[#A78BFA] mt-0.5" />
                <span>{{ ach }}</span>
              </li>
            </ul>
          </div>

          <!-- Verified Tools -->
          <div v-if="item.tools?.length" class="mt-4">
            <h4 class="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-[#94A3B8]">
              Tools &amp; Technologies
            </h4>
            <div class="mt-2 flex flex-wrap gap-1.5">
              <span
                v-for="tool in item.tools"
                :key="tool"
                class="rounded-lg border border-slate-200/80 dark:border-slate-700/60 bg-slate-100/80 dark:bg-[#182238] px-2.5 py-1 font-mono text-xs font-medium text-slate-800 dark:text-[#F1F5F9]"
              >
                {{ tool }}
              </span>
            </div>
          </div>

          <!-- Optional Repo Action -->
          <div
            v-if="item.repoUrl"
            class="mt-5 pt-4 border-t border-slate-200/70 dark:border-slate-700/50 flex justify-end"
          >
            <a
              :href="item.repoUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-fx inline-flex items-center gap-2 rounded-xl border border-blue-400/35 bg-blue-500/10 px-4 py-2 text-xs sm:text-sm font-semibold text-blue-700 dark:text-[#60A5FA] hover:border-blue-400/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <span>{{ item.repoLabel || 'View Repository' }}</span>
              <ExternalLink class="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </transition>
  </teleport>
</template>

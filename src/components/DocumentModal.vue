<script setup lang="ts">
import { ref } from 'vue'
import { Building2, Calendar, FileCheck2, FileText, X } from 'lucide-vue-next'
import type { InternshipDocument } from '../data/internship'
import { useModalFocus } from '../composables/useModalFocus'

const props = defineProps<{
  document: InternshipDocument | null
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const modalRef = ref<HTMLElement | null>(null)
const closeButtonRef = ref<HTMLButtonElement | null>(null)

useModalFocus(
  () => Boolean(props.document),
  modalRef,
  closeButtonRef,
  () => emit('close'),
)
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
        v-if="document"
        class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-4"
        role="dialog"
        aria-modal="true"
        :aria-label="document.title"
        @click.self="emit('close')"
      >
        <div
          ref="modalRef"
          class="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl glass-card p-5 sm:p-6 shadow-2xl border border-emerald-500/25"
        >
          <!-- Modal Header -->
          <div class="flex items-start justify-between gap-4 mb-4">
            <div class="space-y-1">
              <div class="flex flex-wrap items-center gap-2">
                <span
                  class="inline-flex items-center gap-1 rounded-md border px-2.5 py-0.5 font-mono text-[11px] font-medium"
                  :class="
                    document.documentType === 'Scorecard / Graded Report'
                      ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-600 dark:text-emerald-300'
                      : 'bg-emerald-500/15 border-emerald-500/30 text-emerald-600 dark:text-emerald-300'
                  "
                >
                  <FileCheck2 v-if="document.documentType === 'Scorecard / Graded Report'" class="h-3 w-3" />
                  <FileText v-else class="h-3 w-3" />
                  {{ document.documentType }}
                </span>
                <span class="inline-flex items-center gap-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                  <Calendar class="h-3.5 w-3.5" />
                  {{ document.dateLabel }} · {{ document.referenceId }}
                </span>
              </div>
              <h3 class="font-display text-lg sm:text-2xl font-bold text-slate-950 dark:text-white">
                {{ document.title }}
              </h3>
              <p class="flex items-center gap-1.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                <Building2 class="h-4 w-4 text-emerald-500" />
                <span>{{ document.organization }}</span>
              </p>
            </div>
            <button
              ref="closeButtonRef"
              type="button"
              @click="emit('close')"
              class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 dark:border-white/15 bg-white/70 dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:border-emerald-400 hover:text-emerald-500 transition-colors cursor-pointer"
              aria-label="Close document preview"
            >
              <X class="h-5 w-5" />
            </button>
          </div>

          <!-- Full Legible Document View -->
          <div
            class="relative w-full overflow-auto rounded-2xl border border-slate-200/70 dark:border-white/15 bg-slate-950/90 p-2 sm:p-4 flex justify-center"
          >
            <img
              :src="document.imageUrl"
              :alt="document.title"
              class="max-h-[72vh] w-auto max-w-full rounded-xl object-contain"
            />
          </div>
        </div>
      </div>
    </transition>
  </teleport>
</template>

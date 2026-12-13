<script setup lang="ts">
import { ref } from 'vue'
import { Building2, Calendar, X } from 'lucide-vue-next'
import type { CertificateItem } from '../data/certificates'
import { useModalFocus } from '../composables/useModalFocus'

const props = defineProps<{
  certificate: CertificateItem | null
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const modalRef = ref<HTMLElement | null>(null)
const closeButtonRef = ref<HTMLButtonElement | null>(null)

useModalFocus(
  () => Boolean(props.certificate),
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
        v-if="certificate"
        class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-4"
        role="dialog"
        aria-modal="true"
        :aria-label="certificate.title"
        @click.self="emit('close')"
      >
        <div
          ref="modalRef"
          class="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl glass-card p-5 sm:p-6 shadow-2xl border border-blue-500/25"
        >
          <!-- Modal Header -->
          <div class="flex items-start justify-between gap-4 mb-4">
            <div class="space-y-1">
              <div class="flex flex-wrap items-center gap-2">
                <span
                  class="inline-block rounded-md bg-blue-500/15 border border-blue-500/30 px-2.5 py-0.5 font-mono text-[11px] font-medium text-blue-600 dark:text-blue-300"
                >
                  {{ certificate.category }}
                </span>
                <span class="inline-flex items-center gap-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                  <Calendar class="h-3.5 w-3.5" />
                  {{ certificate.date }}
                </span>
              </div>
              <h3 class="font-display text-lg sm:text-2xl font-bold text-slate-950 dark:text-white">
                {{ certificate.title }}
              </h3>
              <p class="flex items-center gap-1.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                <Building2 class="h-4 w-4 text-blue-500" />
                <span>{{ certificate.organization }}</span>
              </p>
            </div>
            <button
              ref="closeButtonRef"
              type="button"
              @click="emit('close')"
              class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 dark:border-white/15 bg-white/70 dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:border-blue-400 hover:text-blue-500 transition-colors cursor-pointer"
              aria-label="Close certificate preview"
            >
              <X class="h-5 w-5" />
            </button>
          </div>

          <!-- Enlarged Original Certificate Image -->
          <div
            class="relative w-full overflow-hidden rounded-2xl border border-blue-500/20 bg-slate-100/90 dark:bg-slate-950/90 p-2 sm:p-3 flex items-center justify-center"
          >
            <img
              :src="certificate.imageUrl"
              :alt="certificate.title"
              class="max-h-[70vh] w-auto max-w-full rounded-xl object-contain object-center"
            />
          </div>
        </div>
      </div>
    </transition>
  </teleport>
</template>

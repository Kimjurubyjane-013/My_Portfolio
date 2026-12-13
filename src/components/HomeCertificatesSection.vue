<script setup lang="ts">
import { ref } from 'vue'
import { ArrowRight, Building2, Calendar, ChevronLeft, ChevronRight, Expand } from 'lucide-vue-next'
import { CERTIFICATES, type CertificateItem } from '../data/certificates'
import CertificateModal from './CertificateModal.vue'

const emit = defineEmits<{
  (e: 'navigate', id: string): void
}>()

const activeCertificate = ref<CertificateItem | null>(null)
const trackRef = ref<HTMLElement | null>(null)

function openModal(cert: CertificateItem) {
  activeCertificate.value = cert
}

function closeModal() {
  activeCertificate.value = null
}

function scrollTrack(direction: 'prev' | 'next') {
  const el = trackRef.value
  if (!el) return
  const offset = Math.max(280, Math.round(el.clientWidth * 0.72))
  el.scrollBy({
    left: direction === 'next' ? offset : -offset,
    behavior: 'smooth',
  })
}
</script>

<template>
  <section id="certificates-preview" class="py-10 sm:py-14">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <!-- Section Header -->
      <div class="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div class="max-w-2xl">
          <p class="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-[#60A5FA]">
            05 // Verified Certificates
          </p>
          <h2 class="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-[#F1F5F9]">
            Certificates &amp; <span class="gradient-text">Credentials</span>
          </h2>
          <p class="mt-1.5 text-sm text-slate-600 dark:text-[#94A3B8]">
            Original coursework, networking, and hackathon certificates. Click any card to inspect the full certificate.
          </p>
        </div>

        <div class="flex items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            @click="scrollTrack('prev')"
            class="flex h-9 w-9 items-center justify-center rounded-xl glass-card text-slate-700 dark:text-slate-200 hover:border-blue-400/60 hover:text-blue-600 dark:hover:text-[#60A5FA] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            aria-label="Scroll certificates left"
          >
            <ChevronLeft class="h-4 w-4" />
          </button>
          <button
            type="button"
            @click="scrollTrack('next')"
            class="flex h-9 w-9 items-center justify-center rounded-xl glass-card text-slate-700 dark:text-slate-200 hover:border-blue-400/60 hover:text-blue-600 dark:hover:text-[#60A5FA] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            aria-label="Scroll certificates right"
          >
            <ChevronRight class="h-4 w-4" />
          </button>

          <button
            type="button"
            @click="emit('navigate', 'certificates')"
            class="btn-fx inline-flex items-center gap-2 rounded-xl glass-card px-4 py-2 text-xs sm:text-sm font-semibold text-blue-600 dark:text-[#60A5FA] border-blue-400/30 hover:border-blue-400/60 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <span>View All ({{ CERTIFICATES.length }})</span>
            <ArrowRight class="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <!-- Compact Horizontal Certificate Gallery (all 11 certificates, no tall vertical stack) -->
      <div
        ref="trackRef"
        class="flex gap-4 overflow-x-auto pb-3 snap-x snap-mandatory scroll-smooth"
        aria-label="Certificates horizontal gallery"
      >
        <button
          v-for="cert in CERTIFICATES"
          :key="cert.id"
          type="button"
          @click="openModal(cert)"
          class="group w-[272px] sm:w-[300px] shrink-0 snap-start text-left glass-card glass-card-hover rounded-2xl p-3.5 sm:p-4 flex flex-col justify-between cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          <div>
            <!-- Uncropped 4:3 Certificate Frame -->
            <div
              class="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-100/90 dark:bg-[#0D1220] p-2 flex items-center justify-center"
            >
              <img
                :src="cert.imageUrl"
                :alt="cert.title"
                class="h-full w-full rounded-lg object-contain object-center transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div
                class="absolute top-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded-lg bg-slate-950/75 text-slate-100 opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100"
              >
                <Expand class="h-3.5 w-3.5" />
              </div>
            </div>

            <!-- Verified Metadata -->
            <div class="mt-3 space-y-1.5">
              <div class="flex items-center justify-between gap-2">
                <span
                  class="rounded-md bg-blue-500/12 border border-blue-500/25 px-2 py-0.5 font-mono text-[10px] font-medium text-blue-700 dark:text-[#A78BFA]"
                >
                  {{ cert.category }}
                </span>
                <span class="inline-flex items-center gap-1 font-mono text-[10.5px] text-slate-500 dark:text-[#94A3B8]">
                  <Calendar class="h-3 w-3" />
                  {{ cert.date }}
                </span>
              </div>

              <h3 class="font-display text-sm font-bold leading-snug text-slate-900 dark:text-[#F1F5F9] group-hover:text-blue-600 dark:group-hover:text-[#60A5FA] transition-colors line-clamp-2 min-h-[2.5rem]">
                {{ cert.title }}
              </h3>

              <p class="flex items-center gap-1.5 text-xs text-slate-500 dark:text-[#94A3B8]">
                <Building2 class="h-3.5 w-3.5 shrink-0 text-blue-500/80" />
                <span class="truncate">{{ cert.organization }}</span>
              </p>
            </div>
          </div>

          <div class="mt-3 pt-2.5 border-t border-slate-200/70 dark:border-white/10 flex items-center justify-between text-xs font-semibold text-blue-600 dark:text-[#60A5FA]">
            <span>Inspect certificate</span>
            <Expand class="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </div>
        </button>
      </div>
    </div>

    <CertificateModal :certificate="activeCertificate" @close="closeModal" />
  </section>
</template>

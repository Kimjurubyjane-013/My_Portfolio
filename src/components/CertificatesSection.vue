<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowLeft, Building2, Calendar, Expand } from 'lucide-vue-next'
import { CERTIFICATES, type CertificateItem } from '../data/certificates'
import CertificateModal from './CertificateModal.vue'

const emit = defineEmits<{
  (e: 'back'): void
}>()

type CertFilter = 'All' | CertificateItem['category']

const selectedFilter = ref<CertFilter>('All')
const activeCertificate = ref<CertificateItem | null>(null)

const filterOptions: CertFilter[] = ['All', 'Coursework', 'Networking', 'Hackathon']

const filteredCertificates = computed(() => {
  if (selectedFilter.value === 'All') return CERTIFICATES
  return CERTIFICATES.filter((c) => c.category === selectedFilter.value)
})

function openModal(cert: CertificateItem) {
  activeCertificate.value = cert
}

function closeModal() {
  activeCertificate.value = null
}
</script>

<template>
  <section class="pt-24 pb-16 sm:pt-28 sm:pb-20 min-h-[calc(100vh-5rem)]">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <!-- Top Back Bar & Header -->
      <div class="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div class="space-y-3 max-w-2xl">
          <button
            type="button"
            @click="emit('back')"
            class="inline-flex items-center gap-2 rounded-xl glass-card px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 hover:border-emerald-400/50 hover:text-emerald-600 dark:hover:text-emerald-300 transition-colors cursor-pointer"
          >
            <ArrowLeft class="h-4 w-4" />
            <span>Back to Portfolio</span>
          </button>

          <div>
            <p class="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
              Certificate Gallery
            </p>
            <h1 class="mt-1 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
              Verified <span class="gradient-text">Certificates</span>
            </h1>
            <p class="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Original course, networking, and hackathon certificates. Click any certificate to inspect it in full view.
            </p>
          </div>
        </div>

        <!-- Category Filter -->
        <div class="flex flex-wrap gap-1.5 self-start sm:self-end">
          <button
            v-for="cat in filterOptions"
            :key="cat"
            type="button"
            @click="selectedFilter = cat"
            class="rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer"
            :class="
              selectedFilter === cat
                ? 'bg-gradient-to-r from-[#00D084] to-[#39E6A1] text-[#080B09] shadow-sm'
                : 'glass-card text-slate-600 dark:text-[#A4B2A8] hover:text-slate-950 dark:hover:text-[#F4F7F4]'
            "
          >
            {{ cat }}
          </button>
        </div>
      </div>

      <!-- Compact Responsive Certificate Grid (3 cols desktop / 2 cols tablet / 1 col mobile) -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <button
          v-for="cert in filteredCertificates"
          :key="cert.id"
          type="button"
          @click="openModal(cert)"
          class="group text-left glass-card rounded-2xl p-3.5 sm:p-4 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400/45 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        >
          <div>
            <!-- Original Certificate Thumbnail (No Cropping) -->
            <div
              class="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-900/5 dark:bg-[#0d1410] p-1.5 flex items-center justify-center"
            >
              <img
                :src="cert.imageUrl"
                :alt="cert.title"
                loading="lazy"
                class="h-full w-full rounded-lg object-contain transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div
                class="absolute top-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded-lg bg-slate-950/75 text-slate-100 opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100"
              >
                <Expand class="h-3.5 w-3.5" />
              </div>
            </div>

            <!-- Verified Metadata -->
            <div class="mt-3.5 space-y-1.5">
              <div class="flex items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-1.5">
                  <span
                    class="rounded-md bg-emerald-500/12 border border-emerald-500/25 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-700 dark:text-[#39E6A1]"
                  >
                    {{ cert.category }}
                  </span>
                  <span
                    v-if="cert.statusLabel"
                    class="rounded-md bg-teal-500/10 border border-teal-500/25 px-2 py-0.5 font-mono text-[10px] font-medium text-teal-700 dark:text-teal-300"
                  >
                    {{ cert.statusLabel }}
                  </span>
                </div>
                <span class="inline-flex items-center gap-1 font-mono text-[10.5px] text-slate-500 dark:text-[#A4B2A8]">
                  <Calendar class="h-3 w-3" />
                  {{ cert.date }}
                </span>
              </div>

              <h2 class="font-display text-sm sm:text-base font-bold leading-snug text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-300 transition-colors">
                {{ cert.title }}
              </h2>

              <p class="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                <Building2 class="h-3.5 w-3.5 shrink-0 text-emerald-500/80" />
                <span class="truncate">{{ cert.organization }}</span>
              </p>
            </div>
          </div>

          <div class="mt-3 pt-2.5 border-t border-slate-200/70 dark:border-white/10 flex items-center justify-between text-xs font-medium text-emerald-600 dark:text-emerald-400">
            <span>View certificate</span>
            <Expand class="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </div>
        </button>
      </div>
    </div>

    <CertificateModal :certificate="activeCertificate" @close="closeModal" />
  </section>
</template>

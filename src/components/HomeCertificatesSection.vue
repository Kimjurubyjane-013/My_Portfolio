<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowRight, Award, Building2, Calendar, ChevronDown, ChevronUp, Expand, Network, Trophy } from 'lucide-vue-next'
import { CERTIFICATES, type CertificateItem } from '../data/certificates'
import CertificateModal from './CertificateModal.vue'

const emit = defineEmits<{
  (e: 'navigate', id: string): void
}>()

type CertFilter = 'All' | CertificateItem['category']

const selectedFilter = ref<CertFilter>('All')
const showAll = ref(false)
const activeCertificate = ref<CertificateItem | null>(null)

const filterOptions: CertFilter[] = ['All', 'Coursework', 'Networking', 'Hackathon']

const filteredCertificates = computed(() => {
  if (selectedFilter.value === 'All') return CERTIFICATES
  return CERTIFICATES.filter((c) => c.category === selectedFilter.value)
})

const visibleCertificates = computed(() => {
  if (selectedFilter.value !== 'All' || showAll.value) {
    return filteredCertificates.value
  }
  return filteredCertificates.value.slice(0, 6)
})

function openModal(cert: CertificateItem) {
  activeCertificate.value = cert
}

function closeModal() {
  activeCertificate.value = null
}
</script>

<template>
  <section id="certificates-preview" class="py-10 sm:py-14">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <!-- Section Header -->
      <div class="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div class="max-w-2xl">
          <p class="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-[#60A5FA]">
            05 // Verified Certificates
          </p>
          <h2 class="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-[#F1F5F9]">
            Certificates &amp; <span class="gradient-text">Credentials</span>
          </h2>
          <p class="mt-1.5 text-sm text-slate-600 dark:text-[#94A3B8]">
            Verified coursework, networking, and hackathon records. Select View Certificate to inspect any document.
          </p>
        </div>

        <button
          type="button"
          @click="emit('navigate', 'certificates')"
          class="btn-fx inline-flex items-center gap-2 self-start sm:self-auto rounded-xl glass-card px-4 py-2 text-xs sm:text-sm font-semibold text-blue-600 dark:text-[#60A5FA] border-blue-400/30 hover:border-blue-400/60 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          <span>Open Full Gallery ({{ CERTIFICATES.length }})</span>
          <ArrowRight class="h-3.5 w-3.5" />
        </button>
      </div>

      <!-- Compact Category Filter -->
      <div class="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div class="flex flex-wrap gap-1.5">
          <button
            v-for="cat in filterOptions"
            :key="cat"
            type="button"
            @click="selectedFilter = cat"
            class="rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            :class="
              selectedFilter === cat
                ? 'bg-gradient-to-r from-blue-500 to-violet-500 text-white shadow-sm'
                : 'glass-card text-slate-600 dark:text-[#94A3B8] hover:text-slate-950 dark:hover:text-[#F1F5F9]'
            "
          >
            {{ cat }}
            <span class="ml-1 opacity-80">
              ({{ cat === 'All' ? CERTIFICATES.length : CERTIFICATES.filter((c) => c.category === cat).length }})
            </span>
          </button>
        </div>

        <span class="font-mono text-[11px] text-slate-500 dark:text-[#94A3B8]">
          Showing {{ visibleCertificates.length }} of {{ filteredCertificates.length }}
        </span>
      </div>

      <!-- Compact Description-Only Certificate Cards (No Large Images) -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <button
          v-for="cert in visibleCertificates"
          :key="cert.id"
          type="button"
          @click="openModal(cert)"
          class="group text-left glass-card glass-card-hover rounded-2xl p-4 sm:p-5 h-full flex flex-col justify-between cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          <div>
            <!-- Category Icon + Status + Date -->
            <div class="mb-3 flex items-center justify-between gap-2">
              <div class="flex items-center gap-2 min-w-0">
                <span
                  class="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-blue-400/25 bg-blue-500/10 text-blue-600 dark:text-[#60A5FA]"
                >
                  <Network v-if="cert.category === 'Networking'" class="h-3.5 w-3.5" />
                  <Trophy v-else-if="cert.category === 'Hackathon'" class="h-3.5 w-3.5 text-violet-500 dark:text-[#A78BFA]" />
                  <Award v-else class="h-3.5 w-3.5" />
                </span>
                <span class="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-slate-600 dark:text-[#94A3B8]">
                  {{ cert.category }}
                </span>
              </div>

              <span
                v-if="cert.statusLabel"
                class="inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10.5px] font-semibold"
                :class="
                  cert.statusLabel === 'Completed'
                    ? 'border-blue-400/35 bg-blue-500/15 text-blue-700 dark:text-[#60A5FA]'
                    : 'border-violet-400/35 bg-violet-500/15 text-violet-700 dark:text-[#A78BFA]'
                "
              >
                <span class="h-1.5 w-1.5 rounded-full bg-current" />
                {{ cert.statusLabel }}
              </span>
            </div>

            <h3 class="font-display text-sm sm:text-base font-bold leading-snug text-slate-950 dark:text-[#F1F5F9] group-hover:text-blue-600 dark:group-hover:text-[#60A5FA] transition-colors">
              {{ cert.title }}
            </h3>

            <p class="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-blue-600 dark:text-[#60A5FA]">
              <Building2 class="h-3.5 w-3.5 shrink-0" />
              <span class="truncate">{{ cert.organization }}</span>
            </p>

            <p class="mt-2 text-xs leading-relaxed text-slate-600 dark:text-[#94A3B8] line-clamp-3">
              {{ cert.description }}
            </p>
          </div>

          <div class="mt-4 pt-2.5 border-t border-slate-200/70 dark:border-white/10 flex items-center justify-between gap-2 text-xs font-semibold text-blue-600 dark:text-[#60A5FA]">
            <span class="inline-flex items-center gap-1.5">
              <Expand class="h-3.5 w-3.5" />
              <span>View Certificate</span>
            </span>
            <span class="inline-flex items-center gap-1 font-mono text-[10.5px] font-normal text-slate-500 dark:text-[#94A3B8]">
              <Calendar class="h-3 w-3" />
              {{ cert.date }}
            </span>
          </div>
        </button>
      </div>

      <!-- Expand / Collapse remaining records inline -->
      <div v-if="selectedFilter === 'All' && CERTIFICATES.length > 6" class="mt-5 flex justify-center">
        <button
          type="button"
          @click="showAll = !showAll"
          class="btn-fx inline-flex items-center gap-2 rounded-xl glass-card px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-blue-400/60 hover:text-blue-600 dark:hover:text-[#60A5FA] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          <span>{{ showAll ? 'Show Fewer Certificates' : `Show All ${CERTIFICATES.length} Certificates` }}</span>
          <ChevronUp v-if="showAll" class="h-3.5 w-3.5" />
          <ChevronDown v-else class="h-3.5 w-3.5" />
        </button>
      </div>
    </div>

    <CertificateModal :certificate="activeCertificate" @close="closeModal" />
  </section>
</template>

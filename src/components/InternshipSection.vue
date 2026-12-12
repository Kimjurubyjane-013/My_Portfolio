<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowLeft, Award, Building2, Calendar, Expand, FileCheck2, FileText } from 'lucide-vue-next'
import { INTERNSHIP_DOCUMENTS, type InternshipDocument } from '../data/internship'
import DocumentModal from './DocumentModal.vue'

const emit = defineEmits<{
  (e: 'back'): void
}>()

const activeDocument = ref<InternshipDocument | null>(null)

const offerLetters = computed(() =>
  INTERNSHIP_DOCUMENTS.filter((doc) => doc.documentType === 'Offer Letter'),
)

const scorecards = computed(() =>
  INTERNSHIP_DOCUMENTS.filter((doc) => doc.documentType === 'Scorecard / Graded Report'),
)

function openDocument(doc: InternshipDocument) {
  activeDocument.value = doc
}

function closeDocument() {
  activeDocument.value = null
}
</script>

<template>
  <section class="pt-24 pb-16 sm:pt-28 sm:pb-20 min-h-[calc(100vh-5rem)]">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <!-- Top Back Bar & Header -->
      <div class="mb-8 space-y-3 max-w-2xl">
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
            Official Internship Records
          </p>
          <h1 class="mt-1 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
            Internship <span class="gradient-text">Experience</span>
          </h1>
          <p class="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Official internship offer letters and graded evaluation scorecard, kept separate from course certificates. Click any document to inspect the full original record.
          </p>
        </div>
      </div>

      <!-- Group 1: Internship Offer Letters -->
      <div class="mb-10">
        <div class="mb-4 flex items-center gap-2.5">
          <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-500">
            <FileText class="h-4 w-4" />
          </div>
          <div>
            <h2 class="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              Offer Letters
            </h2>
            <p class="text-xs text-slate-500 dark:text-slate-400">
              Official internship admission and program offer letters
            </p>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
          <button
            v-for="doc in offerLetters"
            :key="doc.id"
            type="button"
            @click="openDocument(doc)"
            class="group text-left glass-card rounded-2xl p-4 flex flex-col sm:flex-row gap-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400/45 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <!-- Uncropped Document Portrait Preview -->
            <div
              class="relative w-full sm:w-44 shrink-0 aspect-[3/4] overflow-hidden rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-900/5 dark:bg-[#0d1410] p-1.5 flex items-center justify-center"
            >
              <img
                :src="doc.imageUrl"
                :alt="doc.title"
                loading="lazy"
                class="h-full w-full rounded-lg object-contain transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div
                class="absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-lg bg-slate-950/75 text-slate-100 opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100"
              >
                <Expand class="h-3.5 w-3.5" />
              </div>
            </div>

            <!-- Metadata -->
            <div class="flex flex-1 flex-col justify-between py-0.5 min-w-0">
              <div class="space-y-2">
                <div class="flex flex-wrap items-center gap-2">
                  <span
                    class="inline-flex items-center gap-1 rounded-full border border-emerald-500/35 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-emerald-700 dark:text-emerald-300"
                  >
                    <FileText class="h-3 w-3" />
                    {{ doc.documentType }}
                  </span>
                  <span class="font-mono text-[10.5px] text-slate-500 dark:text-slate-400">
                    ID: {{ doc.referenceId }}
                  </span>
                </div>

                <h3 class="font-display text-base sm:text-lg font-bold text-slate-950 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-300 transition-colors">
                  {{ doc.title }}
                </h3>

                <p class="flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300">
                  <Building2 class="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                  <span>{{ doc.organization }}</span>
                </p>

                <p class="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {{ doc.roleOrTrack }}
                </p>

                <p class="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <Calendar class="h-3.5 w-3.5 shrink-0 text-teal-500" />
                  <span>{{ doc.dateLabel }}</span>
                </p>
              </div>

              <div class="mt-4 pt-2.5 border-t border-slate-200/70 dark:border-white/10 flex items-center justify-between text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <span>Preview original letter</span>
                <Expand class="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </div>
          </button>
        </div>
      </div>

      <!-- Group 2: Internship Scorecard / Graded Report -->
      <div>
        <div class="mb-4 flex items-center gap-2.5">
          <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-500">
            <Award class="h-4 w-4" />
          </div>
          <div>
            <h2 class="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              Internship Scorecard &amp; Reports
            </h2>
            <p class="text-xs text-slate-500 dark:text-slate-400">
              Verified code audit and academic evaluation scorecard
            </p>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <button
            v-for="doc in scorecards"
            :key="doc.id"
            type="button"
            @click="openDocument(doc)"
            class="group text-left glass-card rounded-2xl p-4 flex flex-col sm:flex-row gap-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400/45 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <!-- Uncropped Document Portrait Preview -->
            <div
              class="relative w-full sm:w-44 shrink-0 aspect-[3/4] overflow-hidden rounded-xl border border-emerald-500/25 bg-slate-900/5 dark:bg-[#0d1410] p-1.5 flex items-center justify-center"
            >
              <img
                :src="doc.imageUrl"
                :alt="doc.title"
                loading="lazy"
                class="h-full w-full rounded-lg object-contain transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div
                class="absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-lg bg-slate-950/75 text-slate-100 opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100"
              >
                <Expand class="h-3.5 w-3.5" />
              </div>
            </div>

            <!-- Metadata -->
            <div class="flex flex-1 flex-col justify-between py-0.5 min-w-0">
              <div class="space-y-2">
                <div class="flex flex-wrap items-center gap-2">
                  <span
                    class="inline-flex items-center gap-1 rounded-full border border-emerald-500/35 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-emerald-700 dark:text-emerald-300"
                  >
                    <FileCheck2 class="h-3 w-3" />
                    {{ doc.documentType }}
                  </span>
                  <span class="font-mono text-[10.5px] text-slate-500 dark:text-slate-400">
                    ID: {{ doc.referenceId }}
                  </span>
                </div>

                <h3 class="font-display text-base sm:text-lg font-bold text-slate-950 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-300 transition-colors">
                  {{ doc.title }}
                </h3>

                <p class="flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300">
                  <Building2 class="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                  <span>{{ doc.organization }}</span>
                </p>

                <p class="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {{ doc.roleOrTrack }}
                </p>

                <div
                  class="rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-800 dark:text-emerald-200"
                >
                  {{ doc.summaryNote }}
                </div>

                <p class="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <Calendar class="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                  <span>Issued {{ doc.dateLabel }}</span>
                </p>
              </div>

              <div class="mt-4 pt-2.5 border-t border-slate-200/70 dark:border-white/10 flex items-center justify-between text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <span>Preview full scorecard</span>
                <Expand class="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>

    <DocumentModal :document="activeDocument" @close="closeDocument" />
  </section>
</template>

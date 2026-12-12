<script setup lang="ts">
import { ArrowRight, Award, Briefcase, Calendar, CheckCircle2, ExternalLink, FileText, Globe, Sparkles } from 'lucide-vue-next'
import { INTERNSHIP_EXPERIENCE, SELECTED_OPPORTUNITIES } from '../data/experience'

const emit = defineEmits<{
  (e: 'navigate', id: string): void
}>()
</script>

<template>
  <section id="experience" class="py-10 sm:py-14">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <!-- Section Header -->
      <div class="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div class="max-w-2xl">
          <p class="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600 dark:text-[#00D084]">
            02 // Experience &amp; Selections
          </p>
          <h2 class="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-[#F4F7F4]">
            Internship &amp; <span class="gradient-text">Selected Opportunities</span>
          </h2>
          <p class="mt-1.5 text-sm text-slate-600 dark:text-[#A4B2A8]">
            Verified project-based internship work and current program selections.
          </p>
        </div>

        <button
          type="button"
          @click="emit('navigate', 'internship')"
          class="btn-fx inline-flex items-center gap-2 self-start sm:self-auto rounded-xl glass-card px-4 py-2 text-xs sm:text-sm font-semibold text-emerald-700 dark:text-[#39E6A1] border-emerald-500/30 hover:border-emerald-400/60 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        >
          <FileText class="h-4 w-4" />
          <span>View Redacted Records</span>
          <ArrowRight class="h-3.5 w-3.5" />
        </button>
      </div>

      <div class="grid gap-5 lg:grid-cols-12">
        <!-- Datheon Completed Internship Card -->
        <article
          v-for="exp in INTERNSHIP_EXPERIENCE"
          :key="exp.id"
          class="lg:col-span-8 glass-card rounded-2xl p-5 sm:p-6 border border-emerald-500/25"
        >
          <div class="flex flex-wrap items-start justify-between gap-3">
            <div class="flex items-start gap-3">
              <div
                class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-[#00D084]"
              >
                <Briefcase class="h-5 w-5" />
              </div>
              <div>
                <h3 class="font-display text-base sm:text-lg font-bold text-slate-950 dark:text-[#F4F7F4]">
                  {{ exp.position }}
                </h3>
                <p class="text-xs sm:text-sm font-medium text-emerald-700 dark:text-[#39E6A1]">
                  {{ exp.organization }}
                </p>
              </div>
            </div>

            <span
              class="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/15 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-700 dark:text-[#39E6A1]"
            >
              <span class="h-1.5 w-1.5 rounded-full bg-current" />
              {{ exp.status }}
            </span>
          </div>

          <div class="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-600 dark:text-[#A4B2A8]">
            <span class="inline-flex items-center gap-1.5">
              <Calendar class="h-3.5 w-3.5 text-emerald-500" />
              Commenced {{ exp.commencement }} · {{ exp.duration }}
            </span>
            <span class="inline-flex items-center gap-1.5">
              <Globe class="h-3.5 w-3.5 text-teal-500" />
              {{ exp.engagement }}
            </span>
          </div>

          <!-- Scorecard & Evidence Grid -->
          <div class="mt-4 grid gap-3 sm:grid-cols-2">
            <div class="rounded-xl border border-slate-200/80 dark:border-white/10 bg-white/60 dark:bg-[#151F19]/80 p-3.5">
              <p class="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-emerald-600 dark:text-[#00D084]">
                Performance Scorecard
              </p>
              <ul class="mt-2 space-y-1.5">
                <li
                  v-for="item in exp.scorecardHighlights"
                  :key="item"
                  class="flex items-start gap-2 text-xs text-slate-700 dark:text-[#F4F7F4]"
                >
                  <Award class="h-3.5 w-3.5 shrink-0 text-emerald-500 mt-0.5" />
                  <span>{{ item }}</span>
                </li>
              </ul>
            </div>

            <div class="rounded-xl border border-slate-200/80 dark:border-white/10 bg-white/60 dark:bg-[#151F19]/80 p-3.5">
              <p class="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-emerald-600 dark:text-[#00D084]">
                Verified Evidence
              </p>
              <ul class="mt-2 space-y-1.5">
                <li
                  v-for="ev in exp.evidence"
                  :key="ev"
                  class="flex items-start gap-2 text-xs text-slate-600 dark:text-[#A4B2A8]"
                >
                  <CheckCircle2 class="h-3.5 w-3.5 shrink-0 text-teal-500 mt-0.5" />
                  <span>{{ ev }}</span>
                </li>
              </ul>
            </div>
          </div>

          <div class="mt-4 pt-3 border-t border-slate-200/70 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
            <p class="text-[11px] text-slate-500 dark:text-[#A4B2A8]">
              {{ exp.note }}
            </p>
            <a
              :href="exp.repoUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-fx inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:text-[#39E6A1] hover:border-emerald-400/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <span>{{ exp.repoLabel }}</span>
              <ExternalLink class="h-3.5 w-3.5" />
            </a>
          </div>
        </article>

        <!-- KBZ AppCube Bootcamp Card -->
        <article
          v-for="opp in SELECTED_OPPORTUNITIES"
          :key="opp.id"
          class="lg:col-span-4 glass-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between border border-emerald-500/25"
        >
          <div>
            <div class="flex items-start justify-between gap-3">
              <div
                class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/12 border border-emerald-500/30 text-emerald-600 dark:text-[#39E6A1]"
              >
                <Sparkles class="h-5 w-5" />
              </div>
              <span
                class="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/15 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-700 dark:text-[#39E6A1]"
              >
                <span class="h-1.5 w-1.5 rounded-full bg-current" />
                {{ opp.status }}
              </span>
            </div>

            <div
              class="mt-4 relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200/80 dark:border-white/10 bg-[#080B09]"
            >
              <img
                :src="opp.imageUrl"
                :alt="opp.imageAlt"
                loading="lazy"
                class="h-full w-full object-contain"
              />
            </div>

            <h3 class="mt-4 font-display text-base sm:text-lg font-bold text-slate-950 dark:text-[#F4F7F4]">
              {{ opp.title }}
            </h3>
            <p class="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-[#A4B2A8]">
              {{ opp.summary }}
            </p>
          </div>

          <div class="mt-4 pt-3 border-t border-slate-200/70 dark:border-white/10 font-mono text-[11px] text-slate-500 dark:text-[#A4B2A8]">
            Status: Selected Opportunity
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

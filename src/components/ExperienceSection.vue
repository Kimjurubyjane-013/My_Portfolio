<script setup lang="ts">
import { ArrowRight, Award, Briefcase, Calendar, CheckCircle2, ExternalLink, FileText, Globe, Sparkles } from 'lucide-vue-next'
import { BOOTCAMP_PROGRAMS, INTERNSHIP_EXPERIENCE } from '../data/experience'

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
          <p class="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-[#60A5FA]">
            02 // Experience &amp; Programs
          </p>
          <h2 class="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-[#F1F5F9]">
            Internship &amp; <span class="gradient-text">Bootcamp Programs</span>
          </h2>
          <p class="mt-1.5 text-sm text-slate-600 dark:text-[#94A3B8]">
            Verified project-based internship work, active bootcamp participation, and selected opportunities.
          </p>
        </div>

        <button
          type="button"
          @click="emit('navigate', 'internship')"
          class="btn-fx inline-flex items-center gap-2 self-start sm:self-auto rounded-xl glass-card px-4 py-2 text-xs sm:text-sm font-semibold text-blue-600 dark:text-[#60A5FA] border-blue-400/30 hover:border-blue-400/60 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          <FileText class="h-4 w-4" />
          <span>View Redacted Records</span>
          <ArrowRight class="h-3.5 w-3.5" />
        </button>
      </div>

      <!-- Content-driven vertical stack: Datheon full-width card + balanced 2-col bootcamp row -->
      <div class="space-y-5">
        <!-- Datheon Completed Internship Card -->
        <article
          v-for="exp in INTERNSHIP_EXPERIENCE"
          :key="exp.id"
          class="glass-card rounded-2xl p-5 sm:p-6 border border-blue-400/25"
        >
          <div class="flex flex-wrap items-start justify-between gap-3">
            <div class="flex items-start gap-3">
              <div
                class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/12 border border-blue-400/30 text-blue-600 dark:text-[#60A5FA]"
              >
                <Briefcase class="h-5 w-5" />
              </div>
              <div>
                <h3 class="font-display text-base sm:text-lg font-bold text-slate-950 dark:text-[#F1F5F9]">
                  {{ exp.position }}
                </h3>
                <p class="text-xs sm:text-sm font-medium text-blue-600 dark:text-[#60A5FA]">
                  {{ exp.organization }}
                </p>
              </div>
            </div>

            <span
              class="inline-flex items-center gap-1.5 rounded-full border border-blue-400/35 bg-blue-500/12 px-3 py-1 font-mono text-[11px] font-semibold text-blue-700 dark:text-[#60A5FA]"
            >
              <span class="h-1.5 w-1.5 rounded-full bg-current" />
              {{ exp.status }}
            </span>
          </div>

          <div class="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-600 dark:text-[#94A3B8]">
            <span class="inline-flex items-center gap-1.5">
              <Calendar class="h-3.5 w-3.5 text-blue-500 dark:text-[#60A5FA]" />
              Commenced {{ exp.commencement }} · {{ exp.duration }}
            </span>
            <span class="inline-flex items-center gap-1.5">
              <Globe class="h-3.5 w-3.5 text-violet-500 dark:text-[#A78BFA]" />
              {{ exp.engagement }}
            </span>
          </div>

          <!-- Scorecard & Evidence Grid -->
          <div class="mt-4 grid gap-3 sm:grid-cols-2">
            <div class="rounded-xl border border-slate-200/80 dark:border-slate-700/60 bg-white/60 dark:bg-[#182238]/70 p-3.5">
              <p class="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-blue-600 dark:text-[#60A5FA]">
                Performance Scorecard
              </p>
              <ul class="mt-2 space-y-1.5">
                <li
                  v-for="item in exp.scorecardHighlights"
                  :key="item"
                  class="flex items-start gap-2 text-xs text-slate-700 dark:text-[#F1F5F9]"
                >
                  <Award class="h-3.5 w-3.5 shrink-0 text-blue-500 dark:text-[#60A5FA] mt-0.5" />
                  <span>{{ item }}</span>
                </li>
              </ul>
            </div>

            <div class="rounded-xl border border-slate-200/80 dark:border-slate-700/60 bg-white/60 dark:bg-[#182238]/70 p-3.5">
              <p class="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-violet-600 dark:text-[#A78BFA]">
                Verified Evidence
              </p>
              <ul class="mt-2 space-y-1.5">
                <li
                  v-for="ev in exp.evidence"
                  :key="ev"
                  class="flex items-start gap-2 text-xs text-slate-600 dark:text-[#94A3B8]"
                >
                  <CheckCircle2 class="h-3.5 w-3.5 shrink-0 text-violet-500 dark:text-[#A78BFA] mt-0.5" />
                  <span>{{ ev }}</span>
                </li>
              </ul>
            </div>
          </div>

          <div class="mt-4 pt-3 border-t border-slate-200/70 dark:border-slate-700/50 flex flex-wrap items-center justify-between gap-3">
            <p class="text-[11px] text-slate-500 dark:text-[#94A3B8]">
              {{ exp.note }}
            </p>
            <a
              :href="exp.repoUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-fx inline-flex items-center gap-1.5 rounded-lg border border-blue-400/35 bg-blue-500/10 px-3 py-1.5 text-xs font-semibold text-blue-700 dark:text-[#60A5FA] hover:border-blue-400/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <span>{{ exp.repoLabel }}</span>
              <ExternalLink class="h-3.5 w-3.5" />
            </a>
          </div>
        </article>

        <!-- Bootcamps Row: KBZ AppCube Bootcamp + GCI World Bootcamp -->
        <div class="grid gap-5 md:grid-cols-2 items-stretch">
          <article
            v-for="prog in BOOTCAMP_PROGRAMS"
            :key="prog.id"
            class="glass-card rounded-2xl p-5 flex flex-col sm:flex-row gap-4 sm:items-center border border-slate-200/80 dark:border-slate-700/60"
          >
            <!-- Exact Aspect-Matched Visual Frame (no distortion or excess margins) -->
            <div
              class="w-36 sm:w-40 shrink-0 overflow-hidden rounded-xl border border-slate-200/80 dark:border-slate-700/60 bg-[#0D1220] self-center sm:self-auto"
              :class="prog.imageAspect"
            >
              <img
                :src="prog.imageUrl"
                :alt="prog.imageAlt"
                loading="lazy"
                class="h-full w-full object-cover object-top"
              />
            </div>

            <!-- Content -->
            <div class="flex flex-1 flex-col justify-between min-w-0 h-full">
              <div>
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span class="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-slate-500 dark:text-[#94A3B8]">
                    <Sparkles class="h-3.5 w-3.5 text-violet-500 dark:text-[#A78BFA]" />
                    {{ prog.organization }}
                  </span>

                  <span
                    class="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-semibold"
                    :class="
                      prog.status === 'Selected'
                        ? 'border-violet-400/35 bg-violet-500/12 text-violet-700 dark:text-[#A78BFA]'
                        : 'border-blue-400/35 bg-blue-500/12 text-blue-700 dark:text-[#60A5FA]'
                    "
                  >
                    <span class="h-1.5 w-1.5 rounded-full bg-current" />
                    {{ prog.status }}
                  </span>
                </div>

                <h3 class="mt-2.5 font-display text-base sm:text-lg font-bold text-slate-950 dark:text-[#F1F5F9]">
                  {{ prog.title }}
                </h3>
                <p class="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                  {{ prog.summary }}
                </p>
              </div>

              <div class="mt-4 pt-2.5 border-t border-slate-200/70 dark:border-slate-700/50 font-mono text-[11px] text-slate-500 dark:text-[#94A3B8]">
                {{ prog.statusNote }}
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

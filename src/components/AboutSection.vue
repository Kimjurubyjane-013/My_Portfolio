<script setup lang="ts">
import { Award, BookOpen, Compass, GraduationCap, Languages } from 'lucide-vue-next'
import { PROFILE } from '../data/profile'

const focusAreas = [
  {
    icon: GraduationCap,
    title: 'Education',
    detail: `${PROFILE.degree} · ${PROFILE.universityShort} (${PROFILE.educationPeriod})`,
    accent: 'text-blue-600 dark:text-[#60A5FA]',
  },
  {
    icon: Award,
    title: 'Academic Standing',
    detail: `GPA: ${PROFILE.gpa} at ${PROFILE.universityShort}`,
    accent: 'text-violet-600 dark:text-[#A78BFA]',
  },
  {
    icon: Compass,
    title: 'Career Direction',
    detail: `${PROFILE.careerDirection} · ${PROFILE.careerInterest}`,
    accent: 'text-blue-600 dark:text-[#60A5FA]',
  },
  {
    icon: BookOpen,
    title: 'Approach',
    detail: 'Hands-on projects across Software Development, Agentic AI, Linux & Networking, and Cloud & DevOps',
    accent: 'text-violet-600 dark:text-[#A78BFA]',
  },
]
</script>

<template>
  <section id="about" class="py-10 sm:py-14">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <!-- Section Header -->
      <div class="mb-7 max-w-2xl">
        <p class="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-[#60A5FA]">
          01 // About Me
        </p>
        <h2 class="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-[#F1F5F9]">
          Driven by Curiosity &amp; <span class="gradient-text">Practical Engineering</span>
        </h2>
      </div>

      <div class="grid items-stretch gap-5 lg:grid-cols-12">
        <!-- Left Bio & Languages -->
        <div class="lg:col-span-6 flex flex-col justify-between gap-4">
          <div class="glass-card rounded-2xl p-5 sm:p-6 flex-1 flex items-center">
            <p class="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-[#CBD5E1]">
              {{ PROFILE.aboutText }}
            </p>
          </div>

          <!-- Compact Languages Strip (from Official CV) -->
          <div class="glass-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-[#F1F5F9]">
              <Languages class="h-4 w-4 text-blue-600 dark:text-[#60A5FA]" />
              <span>Languages</span>
            </div>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="lang in PROFILE.languages"
                :key="lang.name"
                class="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 dark:border-slate-700/60 bg-white/70 dark:bg-[#182238]/80 px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-[#F1F5F9]"
              >
                <span>{{ lang.name }}</span>
                <span class="font-mono text-[10.5px] text-blue-600 dark:text-[#60A5FA]">
                  {{ lang.level }}
                </span>
              </span>
            </div>
          </div>
        </div>

        <!-- Right 2x2 Highlight Cards (no portrait) -->
        <div class="lg:col-span-6 grid gap-3.5 sm:grid-cols-2">
          <div
            v-for="item in focusAreas"
            :key="item.title"
            class="glass-card glass-card-hover rounded-2xl p-4 sm:p-5 flex items-start gap-3.5"
          >
            <div
              class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 dark:bg-[#182238] border border-slate-200/80 dark:border-slate-700/60"
            >
              <component :is="item.icon" class="h-4.5 w-4.5" :class="item.accent" />
            </div>
            <div class="min-w-0">
              <h3 class="font-display text-sm font-semibold text-slate-900 dark:text-[#F1F5F9]">
                {{ item.title }}
              </h3>
              <p class="mt-1 text-xs leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                {{ item.detail }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

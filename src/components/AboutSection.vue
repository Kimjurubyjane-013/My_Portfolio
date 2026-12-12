<script setup lang="ts">
import { Award, BookOpen, Compass, GraduationCap, Languages } from 'lucide-vue-next'
import { PROFILE } from '../data/profile'

const focusAreas = [
  {
    icon: GraduationCap,
    title: 'Education',
    detail: `${PROFILE.degree} · ${PROFILE.universityShort} (${PROFILE.educationPeriod})`,
    accent: 'text-emerald-600 dark:text-[#00D084]',
  },
  {
    icon: Award,
    title: 'Academic Standing',
    detail: `GPA: ${PROFILE.gpa} at ${PROFILE.universityShort}`,
    accent: 'text-emerald-500 dark:text-[#39E6A1]',
  },
  {
    icon: Compass,
    title: 'Career Direction',
    detail: `${PROFILE.careerDirection} · ${PROFILE.careerInterest}`,
    accent: 'text-teal-600 dark:text-teal-400',
  },
  {
    icon: BookOpen,
    title: 'Approach',
    detail: 'Hands-on projects across Software Development, Agentic AI, Linux & Networking, and Cloud & DevOps',
    accent: 'text-emerald-600 dark:text-[#00D084]',
  },
]
</script>

<template>
  <section id="about" class="py-10 sm:py-14">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <!-- Section Header -->
      <div class="mb-7 max-w-2xl">
        <p class="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600 dark:text-[#00D084]">
          01 // About Me
        </p>
        <h2 class="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-[#F4F7F4]">
          Driven by Curiosity &amp; <span class="gradient-text">Practical Engineering</span>
        </h2>
      </div>

      <div class="grid items-center gap-8 lg:grid-cols-12">
        <!-- Left Bio, Education, Highlights & Languages -->
        <div class="lg:col-span-7 space-y-4">
          <div class="glass-card rounded-2xl p-5">
            <p class="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-200">
              {{ PROFILE.aboutText }}
            </p>
          </div>

          <div class="grid gap-3.5 sm:grid-cols-2">
            <div
              v-for="item in focusAreas"
              :key="item.title"
              class="glass-card glass-card-hover rounded-2xl p-4 flex items-start gap-3"
            >
              <div
                class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200/80 dark:border-white/10"
              >
                <component :is="item.icon" class="h-4.5 w-4.5" :class="item.accent" />
              </div>
              <div class="min-w-0">
                <h3 class="font-display text-sm font-semibold text-slate-900 dark:text-white">
                  {{ item.title }}
                </h3>
                <p class="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {{ item.detail }}
                </p>
              </div>
            </div>
          </div>

          <!-- Compact Languages Strip (from Official CV) -->
          <div class="glass-card rounded-2xl p-3.5 sm:px-4 flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-[#F4F7F4]">
              <Languages class="h-4 w-4 text-emerald-600 dark:text-[#00D084]" />
              <span>Languages</span>
            </div>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="lang in PROFILE.languages"
                :key="lang.name"
                class="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 dark:border-white/10 bg-white/60 dark:bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-[#F4F7F4]"
              >
                <span>{{ lang.name }}</span>
                <span class="font-mono text-[10.5px] text-emerald-600 dark:text-[#39E6A1]">
                  {{ lang.level }}
                </span>
              </span>
            </div>
          </div>
        </div>

        <!-- Right Futuristic Developer Avatar Illustration -->
        <div class="lg:col-span-5">
          <div class="relative mx-auto max-w-sm">
            <div
              class="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-emerald-500/12 via-teal-500/8 to-emerald-400/12 blur-2xl"
              aria-hidden="true"
            />
            <div class="relative glass-card rounded-3xl p-4 sm:p-5 overflow-hidden">
              <div class="relative aspect-square w-full overflow-hidden rounded-2xl border border-emerald-500/25 bg-[#080B09]">
                <img
                  :src="PROFILE.avatarUrl"
                  :alt="`${PROFILE.name} — Developer Avatar Illustration`"
                  class="h-full w-full object-cover"
                />
              </div>

              <!-- Bottom Caption Strip -->
              <div class="mt-3.5 flex items-center justify-between text-xs text-slate-500 dark:text-[#A4B2A8]">
                <span class="font-medium text-slate-800 dark:text-[#F4F7F4]">{{ PROFILE.name }}</span>
                <span class="font-mono text-emerald-600 dark:text-[#39E6A1]">{{ PROFILE.roleLabel }} · {{ PROFILE.universityShort }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

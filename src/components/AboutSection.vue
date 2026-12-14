<script setup lang="ts">
import { Award, BookOpen, Compass, GraduationCap, Languages } from 'lucide-vue-next'
import { PROFILE } from '../data/profile'

const focusAreas = [
  {
    icon: GraduationCap,
    title: 'Education',
    detail: `${PROFILE.degree} · ${PROFILE.universityShort} (${PROFILE.educationPeriod})`,
    accent: 'text-[#7C3AED] dark:text-[#A78BFA]',
  },
  {
    icon: Award,
    title: 'Academic Standing',
    detail: `GPA: ${PROFILE.gpa} at ${PROFILE.universityShort}`,
    accent: 'text-[#2563EB] dark:text-[#93C5FD]',
  },
  {
    icon: Compass,
    title: 'Career Direction',
    detail: `${PROFILE.careerDirection} · ${PROFILE.careerInterest}`,
    accent: 'text-[#7C3AED] dark:text-[#A78BFA]',
  },
  {
    icon: BookOpen,
    title: 'Engineering Approach',
    detail: 'Learning through hands-on projects across Software Development, Agentic AI, Linux & Networking, and Cloud & DevOps.',
    accent: 'text-[#2563EB] dark:text-[#93C5FD]',
  },
]
</script>

<template>
  <section id="about" class="py-12 sm:py-16">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <!-- Editorial Section Header -->
      <div class="mb-8 max-w-3xl space-y-2">
        <p class="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#7C3AED] dark:text-[#A78BFA]">
          01 // About Me
        </p>
        <h2 class="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#302B40] dark:text-[#F8FAFC] leading-[1.15]">
          Driven by Curiosity &amp;
          <span class="gradient-text">Thoughtful Engineering</span>
        </h2>
        <p class="text-sm sm:text-base font-medium text-[#706780] dark:text-[#CBD5E1]">
          {{ PROFILE.roleLabel }} at {{ PROFILE.universityShort }} · {{ PROFILE.careerDirection }}
        </p>
      </div>

      <div class="grid items-stretch gap-5 lg:grid-cols-12">
        <!-- Editorial Bio Column -->
        <div class="lg:col-span-6 flex flex-col justify-between gap-4">
          <div class="glass-card rounded-2xl p-6 sm:p-7 flex-1 flex flex-col justify-center space-y-4">
            <blockquote class="border-l-2 border-[#A78BFA] pl-4 font-display text-base sm:text-lg font-semibold leading-snug text-[#302B40] dark:text-[#F8FAFC]">
              “Building practical software while exploring how systems, AI agents, and cloud infrastructure work together.”
            </blockquote>
            <p class="max-w-prose text-sm sm:text-[15px] leading-[1.75] text-[#706780] dark:text-[#CBD5E1]">
              {{ PROFILE.aboutText }}
            </p>
          </div>

          <!-- Compact Languages Strip (from Official CV) -->
          <div class="glass-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-2 text-xs font-semibold text-[#302B40] dark:text-[#F8FAFC]">
              <Languages class="h-4 w-4 text-[#7C3AED] dark:text-[#A78BFA]" />
              <span>Languages</span>
            </div>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="lang in PROFILE.languages"
                :key="lang.name"
                class="inline-flex items-center gap-1.5 rounded-lg border border-purple-200/70 dark:border-slate-700/70 bg-[#F8F5FF] dark:bg-[#24334D] px-2.5 py-1 text-xs font-medium text-[#302B40] dark:text-[#F8FAFC]"
              >
                <span>{{ lang.name }}</span>
                <span class="font-mono text-[10.5px] text-[#7C3AED] dark:text-[#93C5FD]">
                  {{ lang.level }}
                </span>
              </span>
            </div>
          </div>
        </div>

        <!-- Right 2x2 Highlight Cards -->
        <div class="lg:col-span-6 grid gap-3.5 sm:grid-cols-2">
          <div
            v-for="item in focusAreas"
            :key="item.title"
            class="glass-card glass-card-hover rounded-2xl p-5 flex items-start gap-3.5"
          >
            <div
              class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F1ECFF] dark:bg-[#24334D] border border-purple-200/70 dark:border-slate-700/70"
            >
              <component :is="item.icon" class="h-4.5 w-4.5" :class="item.accent" />
            </div>
            <div class="min-w-0">
              <h3 class="font-display text-sm font-bold tracking-tight text-[#302B40] dark:text-[#F8FAFC]">
                {{ item.title }}
              </h3>
              <p class="mt-1.5 text-xs leading-relaxed text-[#706780] dark:text-[#CBD5E1]">
                {{ item.detail }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

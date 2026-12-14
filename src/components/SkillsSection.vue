<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import { PREVIEW_SKILL_NAMES, SKILL_CATEGORIES } from '../data/skills'
import SkillLogo from './SkillLogo.vue'

const emit = defineEmits<{
  (e: 'navigate', id: string): void
}>()

const allSkills = SKILL_CATEGORIES.flatMap((category) =>
  category.items.map((item) => ({ ...item, category: category.title })),
)
const previewSkills = PREVIEW_SKILL_NAMES.map((name) => allSkills.find((s) => s.name === name)).filter(
  (s): s is (typeof allSkills)[number] => Boolean(s),
)
</script>

<template>
  <section id="skills" class="py-10 sm:py-12">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div class="max-w-2xl">
          <p class="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#7C3AED] dark:text-[#A78BFA]">
            03 // Core Stack &amp; Foundations
          </p>
          <h2 class="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#302B40] dark:text-[#F8FAFC]">
            Core Stack &amp; <span class="gradient-text">Foundations</span>
          </h2>
          <p class="mt-1.5 text-sm text-[#706780] dark:text-[#CBD5E1]">
            A quick look at the technologies I use most. The full breakdown lives on its own page.
          </p>
        </div>

        <button
          type="button"
          @click="emit('navigate', 'skills-page')"
          class="btn-fx btn-glow group inline-flex items-center gap-2 self-start sm:self-auto rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#A78BFA] dark:from-[#A78BFA] dark:to-[#93C5FD] px-4 py-2.5 text-sm font-semibold text-white dark:text-[#101827] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
        >
          <span>View All Skills</span>
          <ArrowRight class="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </button>
      </div>

      <div class="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
        <div
          v-for="skill in previewSkills"
          :key="skill.name"
          class="skill-card group glass-card rounded-xl p-4 h-full flex flex-col justify-between"
        >
          <div
            class="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-200/70 dark:border-slate-700/70 bg-[#F8F5FF] dark:bg-[#24334D] text-[#302B40] dark:text-[#F8FAFC] transition-transform duration-200 group-hover:scale-105"
          >
            <SkillLogo :name="skill.name" />
          </div>
          <div class="mt-3">
            <h3 class="font-display text-sm font-semibold text-[#302B40] dark:text-[#F8FAFC] truncate">
              {{ skill.name }}
            </h3>
            <p class="font-mono text-[10.5px] text-[#706780] dark:text-[#CBD5E1] truncate">
              {{ skill.category }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

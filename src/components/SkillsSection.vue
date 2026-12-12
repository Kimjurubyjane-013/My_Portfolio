<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import { PREVIEW_SKILL_NAMES, SKILL_CATEGORIES } from '../data/skills'
import { SKILL_ICON_MAP, getSkillAccentClasses } from './skillIcons'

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
          <p class="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600 dark:text-[#00D084]">
            03 // Core Stack &amp; Foundations
          </p>
          <h2 class="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-[#F4F7F4]">
            Core Stack &amp; <span class="gradient-text">Foundations</span>
          </h2>
          <p class="mt-1.5 text-sm text-slate-600 dark:text-[#A4B2A8]">
            A quick look at the technologies I use most. The full breakdown lives on its own page.
          </p>
        </div>

        <button
          type="button"
          @click="emit('navigate', 'skills-page')"
          class="btn-fx btn-glow group inline-flex items-center gap-2 self-start sm:self-auto rounded-xl bg-gradient-to-r from-[#00D084] to-[#39E6A1] px-4 py-2.5 text-sm font-semibold text-[#080B09] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        >
          <span>View All Skills</span>
          <ArrowRight class="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </button>
      </div>

      <div class="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div
          v-for="skill in previewSkills"
          :key="skill.name"
          class="skill-card group glass-card rounded-xl p-3.5"
        >
          <div
            class="flex h-9 w-9 items-center justify-center rounded-lg border transition-all duration-200 group-hover:scale-110"
            :class="getSkillAccentClasses(skill.accent)"
          >
            <component :is="SKILL_ICON_MAP[skill.iconName]" class="h-4.5 w-4.5" />
          </div>
          <h3 class="mt-2.5 font-display text-sm font-semibold text-slate-900 dark:text-white truncate">
            {{ skill.name }}
          </h3>
          <p class="font-mono text-[10.5px] text-slate-500 dark:text-slate-400 truncate">
            {{ skill.category }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ArrowLeft, Layers } from 'lucide-vue-next'
import { SKILL_CATEGORIES } from '../data/skills'
import { SKILL_ICON_MAP, getSkillAccentClasses } from './skillIcons'

const emit = defineEmits<{
  (e: 'back'): void
}>()
</script>

<template>
  <section class="pt-24 pb-16 sm:pt-28 sm:pb-20 min-h-[calc(100vh-5rem)]">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="mb-8 space-y-3 max-w-2xl">
        <button
          type="button"
          @click="emit('back')"
          class="btn-fx inline-flex items-center gap-2 rounded-xl glass-card px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 dark:text-[#F1F5F9] hover:border-blue-400/50 hover:text-blue-600 dark:hover:text-[#A78BFA] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          <ArrowLeft class="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
          <span>Back to Portfolio</span>
        </button>

        <div>
          <p class="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-[#60A5FA]">
            Skills &amp; Foundations
          </p>
          <h1 class="mt-1 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950 dark:text-[#F1F5F9]">
            Core Stack &amp; <span class="gradient-text">Foundations</span>
          </h1>
          <p class="mt-1.5 text-sm text-slate-600 dark:text-[#94A3B8]">
            Technologies, databases, and engineering foundations I work with across coursework and projects.
          </p>
        </div>
      </div>

      <div class="grid gap-5 lg:grid-cols-2 items-stretch">
        <div
          v-for="category in SKILL_CATEGORIES"
          :key="category.id"
          class="glass-card rounded-2xl p-5 flex flex-col"
          :class="[
            category.fullWidth
              ? 'lg:col-span-2 border-blue-500/30 bg-gradient-to-br from-blue-500/[0.05] via-violet-500/[0.03] to-blue-400/[0.04]'
              : '',
          ]"
        >
          <div class="mb-4 flex items-start justify-between gap-3">
            <div class="flex items-start gap-2.5 min-w-0">
              <div
                v-if="category.fullWidth"
                class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-500/15 border border-blue-500/30 text-blue-600 dark:text-[#60A5FA]"
              >
                <Layers class="h-4 w-4" />
              </div>
              <div class="min-w-0">
                <h2 class="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-[#F1F5F9]">
                  {{ category.title }}
                </h2>
                <p class="text-xs text-slate-500 dark:text-[#94A3B8]">
                  {{ category.subtitle }}
                </p>
              </div>
            </div>
            <span
              class="shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[10.5px]"
              :class="
                category.fullWidth
                  ? 'border-blue-500/35 bg-blue-500/15 text-blue-700 dark:text-[#A78BFA]'
                  : 'border-slate-200/80 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 text-slate-600 dark:text-[#94A3B8]'
              "
            >
              {{ category.items.length }} items
            </span>
          </div>

          <div
            class="grid gap-3 flex-1 content-start"
            :class="
              category.fullWidth
                ? 'sm:grid-cols-2 lg:grid-cols-3'
                : 'sm:grid-cols-2'
            "
          >
            <div
              v-for="skill in category.items"
              :key="skill.name"
              class="skill-card group h-full rounded-xl border border-slate-200/80 dark:border-white/10 bg-white/60 dark:bg-[#182238]/60 p-3.5"
            >
              <div class="flex items-center gap-3">
                <div
                  class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-all duration-200 group-hover:scale-110"
                  :class="getSkillAccentClasses(skill.accent)"
                >
                  <component :is="SKILL_ICON_MAP[skill.iconName]" class="h-4.5 w-4.5" />
                </div>
                <div class="min-w-0">
                  <h3 class="font-display text-sm font-semibold text-slate-900 dark:text-[#F1F5F9] truncate">
                    {{ skill.name }}
                  </h3>
                  <p class="text-[11px] leading-snug text-slate-500 dark:text-[#94A3B8] line-clamp-2">
                    {{ skill.note }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

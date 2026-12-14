<script setup lang="ts">
import { ArrowLeft } from 'lucide-vue-next'
import { SKILL_CATEGORIES } from '../data/skills'
import SkillLogo from './SkillLogo.vue'

const emit = defineEmits<{
  (e: 'back'): void
}>()

function getCategoryGridClass(itemCount: number): string {
  if (itemCount === 4) return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
  return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
}
</script>

<template>
  <section class="pt-24 pb-16 sm:pt-28 sm:pb-20 min-h-[calc(100vh-5rem)]">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="mb-8 space-y-3 max-w-2xl">
        <button
          type="button"
          @click="emit('back')"
          class="btn-fx inline-flex items-center gap-2 rounded-xl glass-card px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#302B40] dark:text-[#F8FAFC] hover:border-[#A78BFA]/60 hover:text-[#7C3AED] dark:hover:text-[#A78BFA] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
        >
          <ArrowLeft class="h-4 w-4 transition-transform duration-200" />
          <span>Back to Portfolio</span>
        </button>

        <div>
          <p class="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#7C3AED] dark:text-[#A78BFA]">
            Skills &amp; Foundations
          </p>
          <h1 class="mt-1 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#302B40] dark:text-[#F8FAFC]">
            Core Stack &amp; <span class="gradient-text">Foundations</span>
          </h1>
          <p class="mt-1.5 text-sm text-[#706780] dark:text-[#CBD5E1]">
            Technologies, databases, and engineering foundations I work with across coursework and projects.
          </p>
        </div>
      </div>

      <!-- Coherent Full-Width Category System (consistent alignment across all 6 categories) -->
      <div class="space-y-5">
        <div
          v-for="category in SKILL_CATEGORIES"
          :key="category.id"
          class="glass-card rounded-2xl p-5 sm:p-6"
        >
          <div class="mb-4 flex items-start justify-between gap-3">
            <div class="min-w-0">
              <h2 class="font-display text-base sm:text-lg font-bold text-[#302B40] dark:text-[#F8FAFC]">
                {{ category.title }}
              </h2>
              <p class="text-xs text-[#706780] dark:text-[#CBD5E1]">
                {{ category.subtitle }}
              </p>
            </div>
            <span
              class="shrink-0 rounded-full border border-purple-200/70 dark:border-slate-700/70 bg-[#F8F5FF] dark:bg-[#24334D] px-2.5 py-0.5 font-mono text-[10.5px] text-[#706780] dark:text-[#CBD5E1]"
            >
              {{ category.items.length }} items
            </span>
          </div>

          <div class="grid gap-3.5 items-stretch" :class="getCategoryGridClass(category.items.length)">
            <div
              v-for="skill in category.items"
              :key="skill.name"
              class="skill-card group h-full rounded-xl border border-purple-200/70 dark:border-slate-700/70 bg-white/80 dark:bg-[#24334D]/75 p-4 flex items-start gap-3"
            >
              <div
                class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-purple-200/70 dark:border-slate-700/70 bg-[#F8F5FF] dark:bg-[#101827]/70 text-[#302B40] dark:text-[#F8FAFC] transition-transform duration-200 group-hover:scale-105"
              >
                <SkillLogo :name="skill.name" />
              </div>
              <div class="min-w-0">
                <h3 class="font-display text-sm font-semibold text-[#302B40] dark:text-[#F8FAFC] truncate">
                  {{ skill.name }}
                </h3>
                <p class="mt-0.5 text-[11.5px] leading-snug text-[#706780] dark:text-[#CBD5E1]">
                  {{ skill.note }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

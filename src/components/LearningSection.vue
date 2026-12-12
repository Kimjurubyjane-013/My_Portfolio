<script setup lang="ts">
import { BookOpen, Compass } from 'lucide-vue-next'
import { CURRENTLY_LEARNING } from '../data/learning'
</script>

<template>
  <section id="learning" class="py-10 sm:py-14">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="mb-7 max-w-2xl">
        <p class="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600 dark:text-[#00D084]">
          05 // Currently Learning
        </p>
        <h2 class="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-[#F4F7F4]">
          Active Study &amp; <span class="gradient-text">Technical Exploration</span>
        </h2>
        <p class="mt-1.5 text-sm text-slate-600 dark:text-[#A4B2A8]">
          Ongoing courses and technical areas I am actively studying (distinct from completed certifications).
        </p>
      </div>

      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <article
          v-for="item in CURRENTLY_LEARNING"
          :key="item.id"
          class="glass-card glass-card-hover rounded-2xl p-4 sm:p-5 flex flex-col justify-between"
        >
          <div>
            <div class="flex items-center justify-between gap-2">
              <div
                class="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/12 border border-emerald-500/30 text-emerald-600 dark:text-[#00D084]"
              >
                <Compass v-if="item.status === 'Learning / Exploring'" class="h-4.5 w-4.5" />
                <BookOpen v-else class="h-4.5 w-4.5" />
              </div>

              <span
                class="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-emerald-700 dark:text-[#39E6A1]"
              >
                <span class="h-1.5 w-1.5 rounded-full bg-current" />
                {{ item.status }}
              </span>
            </div>

            <h3 class="mt-3.5 font-display text-sm sm:text-base font-bold leading-snug text-slate-950 dark:text-[#F4F7F4]">
              {{ item.title }}
            </h3>
            <p class="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-[#A4B2A8]">
              {{ item.focus }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

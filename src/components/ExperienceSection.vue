<script setup lang="ts">
import { ref } from 'vue'
import { ArrowRight, ArrowUpRight, Award, Briefcase, FileText, Sparkles } from 'lucide-vue-next'
import {
  EXPERIENCE_RECORDS,
  type ExperienceCardItem,
  type ExperienceStatus,
} from '../data/experience'
import ExperienceDetailModal from './ExperienceDetailModal.vue'

const emit = defineEmits<{
  (e: 'navigate', id: string): void
}>()

const activeExperience = ref<ExperienceCardItem | null>(null)

function openExperience(item: ExperienceCardItem) {
  activeExperience.value = item
}

function closeExperience() {
  activeExperience.value = null
}

function getStatusBadgeClass(status: ExperienceStatus): string {
  switch (status) {
    case 'Completed':
      return 'border-blue-400/35 bg-blue-500/15 text-blue-700 dark:text-[#60A5FA]'
    case 'Joined / In Progress':
      return 'border-amber-500/35 bg-amber-500/15 text-amber-700 dark:text-amber-300'
    case 'Selected':
    case 'Participated':
      return 'border-violet-400/35 bg-violet-500/15 text-violet-700 dark:text-[#A78BFA]'
  }
}

function getAccentStripe(accent: ExperienceCardItem['accent']): string {
  switch (accent) {
    case 'blue':
      return 'from-[#60A5FA] to-blue-600'
    case 'violet':
      return 'from-[#A78BFA] to-violet-600'
    case 'indigo':
      return 'from-indigo-400 to-[#60A5FA]'
    case 'sky':
      return 'from-sky-400 to-[#A78BFA]'
  }
}
</script>

<template>
  <section id="experience" class="py-10 sm:py-14">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <!-- Section Header -->
      <div class="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div class="max-w-2xl">
          <p class="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-[#60A5FA]">
            02 // Experience &amp; Training
          </p>
          <h2 class="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-[#F1F5F9]">
            Internships, Bootcamps &amp; <span class="gradient-text">Achievements</span>
          </h2>
          <p class="mt-1.5 text-sm text-slate-600 dark:text-[#94A3B8]">
            Select any card to inspect verified internship results, bootcamp statuses, and training records.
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

      <!-- Interactive UNO-Inspired Experience Card Gallery (content-driven sizing, zero dead space) -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <article
          v-for="item in EXPERIENCE_RECORDS"
          :key="item.id"
          tabindex="0"
          role="button"
          :aria-label="`Explore ${item.title} details`"
          @click="openExperience(item)"
          @keydown.enter.prevent="openExperience(item)"
          @keydown.space.prevent="openExperience(item)"
          class="group relative glass-card rounded-2xl p-2 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-400/50 hover:shadow-[0_20px_44px_-16px_rgba(96,165,250,0.22)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          <div class="relative flex flex-1 flex-col justify-between rounded-xl border border-slate-200/70 dark:border-slate-700/50 bg-white/50 dark:bg-[#0D1220]/70 p-3.5 sm:p-4 overflow-hidden">
            <!-- Top Accent Stripe -->
            <div
              class="absolute inset-x-0 top-0 h-1 bg-gradient-to-r"
              :class="getAccentStripe(item.accent)"
              aria-hidden="true"
            />

            <div>
              <!-- Category Label + Exact Status Badge -->
              <div class="mb-3 flex items-center justify-between gap-2 pt-0.5">
                <span class="inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-600 dark:text-[#94A3B8]">
                  <Briefcase v-if="item.id === 'datheon-ml-ds'" class="h-3 w-3 text-blue-500" />
                  <Award v-else-if="item.status === 'Completed' || item.status === 'Participated'" class="h-3 w-3 text-blue-500" />
                  <Sparkles v-else class="h-3 w-3 text-violet-500" />
                  {{ item.categoryLabel }}
                </span>

                <span
                  class="inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold"
                  :class="getStatusBadgeClass(item.status)"
                >
                  <span class="h-1.5 w-1.5 rounded-full bg-current" />
                  {{ item.status }}
                </span>
              </div>

              <!-- Visual Frame (consistent height, never stretches or distorts images) -->
              <div
                v-if="item.imageUrl"
                class="mb-3 aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-200/80 dark:border-slate-700/60 bg-[#080B12] flex items-center justify-center p-1.5"
              >
                <img
                  :src="item.imageUrl"
                  :alt="item.imageAlt || item.title"
                  loading="lazy"
                  class="h-full w-full rounded-lg object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <p class="font-mono text-[11px] font-medium text-blue-600 dark:text-[#60A5FA] truncate">
                {{ item.organization }}
              </p>

              <h3 class="mt-1 font-display text-sm sm:text-base font-bold leading-snug text-slate-950 dark:text-[#F1F5F9] group-hover:text-blue-600 dark:group-hover:text-[#60A5FA] transition-colors">
                {{ item.title }}
              </h3>

              <p class="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-[#94A3B8] line-clamp-2">
                {{ item.summary }}
              </p>

              <!-- Key Achievement Pill (when verified) -->
              <div
                v-if="item.achievements?.length"
                class="mt-2.5 inline-flex items-center gap-1.5 rounded-lg border border-violet-400/25 bg-violet-500/10 px-2.5 py-1 text-[11px] font-medium text-violet-700 dark:text-[#A78BFA]"
              >
                <Award class="h-3 w-3 shrink-0" />
                <span class="truncate">{{ item.achievements[0] }}</span>
              </div>
            </div>

            <!-- Explore Cue -->
            <div class="mt-3.5 pt-2.5 border-t border-slate-200/70 dark:border-slate-700/50 flex items-center justify-between text-xs font-semibold text-blue-600 dark:text-[#60A5FA]">
              <span class="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                <span>Explore Details</span>
                <ArrowUpRight class="h-3.5 w-3.5" />
              </span>
              <span v-if="item.dateOrDuration" class="font-mono text-[10px] font-normal text-slate-500 dark:text-[#94A3B8] truncate max-w-[50%]">
                {{ item.dateOrDuration.split('·')[0].trim() }}
              </span>
            </div>
          </div>
        </article>
      </div>
    </div>

    <ExperienceDetailModal :item="activeExperience" @close="closeExperience" />
  </section>
</template>

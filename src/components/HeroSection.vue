<script lang="ts">
let hasRevealedHero = false
</script>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { ArrowRight, Download, Github, Linkedin, Mail, Sparkles } from 'lucide-vue-next'
import { PROFILE } from '../data/profile'
import { useCvDownloadUrl } from '../utils/cvDownload'
import BrandMonogram from './BrandMonogram.vue'
import HeroIllustration from './HeroIllustration.vue'
import SkillBroadcastBar from './SkillBroadcastBar.vue'

const { cvDownloadUrl } = useCvDownloadUrl()
const shouldAnimateHero = ref(!hasRevealedHero)
const nameWords = PROFILE.name.split(' ')

onMounted(() => {
  hasRevealedHero = true
})

const emit = defineEmits<{
  (e: 'navigate', id: string): void
}>()
</script>

<template>
  <section
    id="home"
    class="relative pt-24 pb-10 sm:pt-28 sm:pb-14"
  >
    <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="grid items-center gap-9 lg:grid-cols-12 lg:gap-8">
        <!-- Left Content -->
        <div class="lg:col-span-7 space-y-5">
          <!-- Aurora Orbit Centerpiece (Hero Aura Animation) + Status Pill -->
          <div class="space-y-3">
            <div class="flex flex-wrap items-center gap-3">
              <BrandMonogram size="hero" animation="aura" />
            </div>

            <div
              class="inline-flex items-center gap-2 rounded-full border border-[#A78BFA]/35 bg-[#A78BFA]/12 px-3.5 py-1.5 text-xs font-medium text-[#6D28D9] dark:text-[#E0B7FF] backdrop-blur-md"
            >
              <Sparkles class="h-3.5 w-3.5 text-[#A78BFA] dark:text-[#C4A1FF] shrink-0" />
              <span>{{ PROFILE.roleLabel }} · {{ PROFILE.universityShort }} · GPA {{ PROFILE.gpa }}</span>
            </div>
          </div>

          <!-- Greeting + Name (staggered reveal once per page load; accessible full text) -->
          <div class="space-y-2">
            <p class="text-sm sm:text-base font-medium text-[#706780] dark:text-[#CBD5E1]">
              Hello, I'm
            </p>
            <h1
              :aria-label="PROFILE.name"
              class="font-display text-4xl sm:text-5xl lg:text-[3.3rem] font-bold tracking-tight text-[#302B40] dark:text-[#F8FAFC] leading-[1.08]"
            >
              <span class="sr-only">{{ PROFILE.name }}</span>
              <span aria-hidden="true" class="inline-flex flex-wrap gap-x-[0.26em]">
                <span
                  v-for="(word, idx) in nameWords"
                  :key="word + idx"
                  class="gradient-text inline-block"
                  :class="shouldAnimateHero ? 'hero-word-reveal' : ''"
                  :style="shouldAnimateHero ? { animationDelay: `${idx * 75}ms` } : undefined"
                >
                  {{ word }}
                </span>
              </span>
            </h1>
            <p
              class="font-display text-base sm:text-lg font-semibold text-[#302B40] dark:text-[#F8FAFC]"
              :class="shouldAnimateHero ? 'hero-subtitle-reveal' : ''"
            >
              {{ PROFILE.roleLabel }}
              <span class="mx-1.5 text-[#A78BFA] dark:text-[#93C5FD]">|</span>
              <span class="text-[#706780] dark:text-[#CBD5E1] font-medium">{{ PROFILE.careerDirection }}</span>
            </p>
          </div>

          <!-- Concise Hero Copy -->
          <p
            class="max-w-xl text-sm sm:text-base leading-relaxed text-[#786A8C] dark:text-[#C6B9D8]"
          >
            {{ PROFILE.heroSummary }}
          </p>

          <!-- Primary CTA Buttons -->
          <div class="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              @click="emit('navigate', 'projects')"
              class="btn-fx btn-glow group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#A78BFA] to-[#C084FC] dark:from-[#C4A1FF] dark:to-[#E0B7FF] px-5 py-2.5 text-sm font-semibold text-white dark:text-[#171126] shadow-md shadow-purple-900/20 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
            >
              <span>Explore My Projects</span>
              <ArrowRight class="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <a
              :href="cvDownloadUrl"
              download="Jue_Hnin_Pwint_Tun_CV.pdf"
              class="btn-fx group inline-flex items-center gap-2 rounded-xl glass-card px-4 py-2.5 text-sm font-semibold text-[#6D28D9] dark:text-[#E0B7FF] border-[#A78BFA]/35 hover:border-[#C4A1FF]/70 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
            >
              <Download class="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
              <span>Download CV</span>
            </a>

            <button
              type="button"
              @click="emit('navigate', 'contact')"
              class="btn-fx group inline-flex items-center gap-2 rounded-xl glass-card px-4 py-2.5 text-sm font-semibold text-[#302342] dark:text-[#FAF7FF] hover:border-[#A78BFA]/60 hover:text-[#6D28D9] dark:hover:text-[#E0B7FF] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
            >
              <span>Contact Me</span>
              <ArrowRight class="h-4 w-4 opacity-70 transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-100" />
            </button>
          </div>

          <!-- Social Links -->
          <div class="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              @click="emit('navigate', 'contact')"
              class="group mr-1 inline-flex items-center gap-1.5 rounded-md px-1 py-0.5 text-sm font-semibold tracking-wide text-slate-800 dark:text-blue-100 transition-colors duration-200 hover:text-blue-600 dark:hover:text-blue-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <span>Connect</span>
              <ArrowRight class="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <a
              :href="PROFILE.githubUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-fx inline-flex items-center gap-2 rounded-xl glass-card px-3 py-1.5 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-blue-400/60 hover:text-blue-600 dark:hover:text-blue-300"
            >
              <Github class="h-4 w-4" />
              <span>GitHub</span>
            </a>

            <a
              :href="PROFILE.linkedinUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-fx inline-flex items-center gap-2 rounded-xl glass-card px-3 py-1.5 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-violet-400/60 hover:text-violet-500 dark:hover:text-violet-300"
            >
              <Linkedin class="h-4 w-4" />
              <span>LinkedIn</span>
            </a>

            <a
              :href="`mailto:${PROFILE.email}`"
              class="btn-fx inline-flex items-center gap-2 rounded-xl glass-card px-3 py-1.5 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-blue-400/60 hover:text-blue-500 dark:hover:text-blue-300"
            >
              <Mail class="h-4 w-4" />
              <span>Email</span>
            </a>
          </div>
        </div>

        <!-- Right Layered Workspace Illustration -->
        <div class="lg:col-span-5">
          <HeroIllustration />
        </div>
      </div>

      <!-- Futuristic Skill & Goal Broadcast Bar -->
      <SkillBroadcastBar />
    </div>
  </section>
</template>

<style scoped>
@keyframes heroWordIn {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes heroSubtitleIn {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.hero-word-reveal {
  animation: heroWordIn 0.42s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.hero-subtitle-reveal {
  animation: heroSubtitleIn 0.45s cubic-bezier(0.22, 1, 0.36, 1) 0.28s both;
}

@media (prefers-reduced-motion: reduce) {
  .hero-word-reveal,
  .hero-subtitle-reveal {
    animation: none;
    opacity: 1;
    transform: none;
  }
}
</style>

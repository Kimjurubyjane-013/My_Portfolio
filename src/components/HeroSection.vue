<script setup lang="ts">
import { ArrowRight, Download, Github, Linkedin, Mail, Sparkles } from 'lucide-vue-next'
import { PROFILE } from '../data/profile'
import { useCvDownloadUrl } from '../utils/cvDownload'
import HeroIllustration from './HeroIllustration.vue'

const { cvDownloadUrl } = useCvDownloadUrl()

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
          <!-- Status Pill with Mini Avatar -->
          <div
            class="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 pr-3.5 pl-1.5 py-1 text-xs font-medium text-emerald-700 dark:text-[#39E6A1] backdrop-blur-md"
          >
            <img
              :src="PROFILE.avatarUrl"
              :alt="PROFILE.name"
              class="h-6 w-6 rounded-full object-cover border border-emerald-400/50 bg-[#080B09]"
            />
            <Sparkles class="h-3.5 w-3.5 text-[#00D084] shrink-0" />
            <span>{{ PROFILE.roleLabel }} · {{ PROFILE.universityShort }} · GPA {{ PROFILE.gpa }}</span>
          </div>

          <!-- Greeting + Name -->
          <div class="space-y-2">
            <p class="text-sm sm:text-base font-medium text-slate-600 dark:text-[#A4B2A8]">
              Hello, I'm
            </p>
            <h1
              class="font-display text-4xl sm:text-5xl lg:text-[3.3rem] font-bold tracking-tight text-slate-950 dark:text-[#F4F7F4] leading-[1.08]"
            >
              <span class="gradient-text">{{ PROFILE.name }}</span>
            </h1>
            <p
              class="font-display text-base sm:text-lg font-semibold text-slate-800 dark:text-[#F4F7F4]"
            >
              {{ PROFILE.careerDirection }}
              <span class="mx-1.5 text-emerald-500 dark:text-[#00D084]">·</span>
              <span class="text-slate-600 dark:text-[#A4B2A8] font-medium">{{ PROFILE.roleLabel }} at {{ PROFILE.universityShort }}</span>
            </p>
          </div>

          <!-- Concise Hero Copy -->
          <p
            class="max-w-xl text-sm sm:text-base leading-relaxed text-slate-600 dark:text-[#A4B2A8]"
          >
            {{ PROFILE.heroSummary }}
          </p>

          <!-- Primary CTA Buttons -->
          <div class="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              @click="emit('navigate', 'projects')"
              class="btn-fx btn-glow group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00D084] to-[#39E6A1] px-5 py-2.5 text-sm font-semibold text-[#080B09] shadow-md shadow-emerald-950/30 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <span>Explore My Projects</span>
              <ArrowRight class="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <a
              :href="cvDownloadUrl"
              download="Jue_Hnin_Pwint_Tun_CV.pdf"
              class="btn-fx group inline-flex items-center gap-2 rounded-xl glass-card px-4 py-2.5 text-sm font-semibold text-emerald-700 dark:text-[#39E6A1] border-emerald-500/30 hover:border-emerald-400/70 hover:shadow-[0_10px_26px_-12px_rgba(0,208,132,0.4)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <Download class="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
              <span>Download CV</span>
            </a>

            <button
              type="button"
              @click="emit('navigate', 'contact')"
              class="btn-fx group inline-flex items-center gap-2 rounded-xl glass-card px-4 py-2.5 text-sm font-semibold text-slate-800 dark:text-[#F4F7F4] hover:border-emerald-400/60 hover:text-emerald-600 dark:hover:text-[#39E6A1] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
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
              class="group mr-1 inline-flex items-center gap-1.5 rounded-md px-1 py-0.5 text-sm font-semibold tracking-wide text-slate-800 dark:text-emerald-100 transition-colors duration-200 hover:text-emerald-600 dark:hover:text-emerald-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <span>Connect</span>
              <ArrowRight class="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <a
              :href="PROFILE.githubUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-fx inline-flex items-center gap-2 rounded-xl glass-card px-3 py-1.5 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-emerald-400/60 hover:text-emerald-600 dark:hover:text-emerald-300"
            >
              <Github class="h-4 w-4" />
              <span>GitHub</span>
            </a>

            <a
              :href="PROFILE.linkedinUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-fx inline-flex items-center gap-2 rounded-xl glass-card px-3 py-1.5 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-teal-400/60 hover:text-teal-500 dark:hover:text-teal-300"
            >
              <Linkedin class="h-4 w-4" />
              <span>LinkedIn</span>
            </a>

            <a
              :href="`mailto:${PROFILE.email}`"
              class="btn-fx inline-flex items-center gap-2 rounded-xl glass-card px-3 py-1.5 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-emerald-400/60 hover:text-emerald-500 dark:hover:text-emerald-300"
            >
              <Mail class="h-4 w-4" />
              <span>Email</span>
            </a>
          </div>
        </div>

        <!-- Right Futuristic Illustration -->
        <div class="lg:col-span-5">
          <HeroIllustration />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Github, Linkedin, Mail } from 'lucide-vue-next'
import { PROFILE } from '../data/profile'
import BrandMonogram from './BrandMonogram.vue'
</script>

<template>
  <footer class="relative border-t border-purple-200/70 dark:border-slate-700/60 py-10 sm:py-12">
    <!-- Subtle top gradient hairline -->
    <div
      class="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#A78BFA]/60 to-transparent"
      aria-hidden="true"
    />

    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <!-- Brand & Statement -->
        <div class="space-y-2 max-w-md">
          <div class="flex items-center gap-3">
            <BrandMonogram size="sm" />
            <div>
              <p class="font-display text-sm font-bold tracking-tight text-[#302B40] dark:text-[#F8FAFC]">
                {{ PROFILE.name }}
              </p>
              <p class="font-mono text-[11px] text-[#706780] dark:text-[#CBD5E1]">
                {{ PROFILE.roleLabel }} · {{ PROFILE.universityShort }}
              </p>
            </div>
          </div>
          <p class="text-xs sm:text-sm leading-relaxed text-[#706780] dark:text-[#CBD5E1]">
            Building thoughtful software, exploring intelligent systems, and learning through creation.
          </p>
        </div>

        <!-- Verified Links -->
        <div class="flex flex-wrap items-center gap-2">
          <a
            :href="PROFILE.githubUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-fx inline-flex items-center gap-1.5 rounded-xl glass-card px-3 py-1.5 text-xs font-semibold text-[#302B40] dark:text-[#F8FAFC] hover:border-[#A78BFA]/60 hover:text-[#7C3AED] dark:hover:text-[#A78BFA]"
          >
            <Github class="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>
          <a
            :href="PROFILE.linkedinUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-fx inline-flex items-center gap-1.5 rounded-xl glass-card px-3 py-1.5 text-xs font-semibold text-[#302B40] dark:text-[#F8FAFC] hover:border-[#93C5FD]/60 hover:text-[#2563EB] dark:hover:text-[#93C5FD]"
          >
            <Linkedin class="h-3.5 w-3.5" />
            <span>LinkedIn</span>
          </a>
          <a
            :href="`mailto:${PROFILE.email}`"
            class="btn-fx inline-flex items-center gap-1.5 rounded-xl glass-card px-3 py-1.5 text-xs font-semibold text-[#302B40] dark:text-[#F8FAFC] hover:border-[#A78BFA]/60 hover:text-[#7C3AED] dark:hover:text-[#A78BFA]"
          >
            <Mail class="h-3.5 w-3.5" />
            <span>Email</span>
          </a>
        </div>
      </div>

      <div class="mt-6 pt-5 border-t border-purple-200/50 dark:border-slate-800/80 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-[11px] text-[#706780] dark:text-[#CBD5E1]">
        <p>© 2026 {{ PROFILE.name }}. All rights reserved.</p>
        <p class="font-mono">{{ PROFILE.tagline }}</p>
      </div>
    </div>
  </footer>
</template>

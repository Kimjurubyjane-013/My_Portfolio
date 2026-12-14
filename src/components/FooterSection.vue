<script setup lang="ts">
import { PROFILE } from '../data/profile'
import BrandMonogram from './BrandMonogram.vue'
</script>

<template>
  <footer class="border-t border-purple-200/70 dark:border-[#C4A1FF]/15 py-8 sm:py-10">
    <div
      class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 lg:px-8 sm:text-left"
    >
      <div class="flex items-center gap-2.5">
        <BrandMonogram size="sm" />
        <p class="text-xs sm:text-sm text-[#786A8C] dark:text-[#C6B9D8]">
          © 2026 {{ PROFILE.name }}. All rights reserved.
        </p>
      </div>
      <p class="font-display text-xs sm:text-sm font-medium gradient-text">
        {{ PROFILE.tagline }}
      </p>
    </div>
  </footer>
</template>

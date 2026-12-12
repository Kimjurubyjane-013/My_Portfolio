<script setup lang="ts">
import { PROFILE } from '../data/profile'
</script>

<template>
  <footer class="border-t border-slate-200/80 dark:border-white/10 py-8 sm:py-10">
    <div
      class="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 text-center sm:flex-row sm:px-6 lg:px-8 sm:text-left"
    >
      <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
        © 2026 {{ PROFILE.name }}. All rights reserved.
      </p>
      <p class="font-display text-xs sm:text-sm font-medium gradient-text">
        {{ PROFILE.tagline }}
      </p>
    </div>
  </footer>
</template>

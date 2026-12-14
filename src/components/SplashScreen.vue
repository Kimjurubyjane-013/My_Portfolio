<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { PROFILE } from '../data/profile'
import BrandMonogram from './BrandMonogram.vue'

const visible = ref(true)
const fadingOut = ref(false)

let fadeTimer: number | null = null
let hideTimer: number | null = null

const SPARKS = [
  { id: 1, left: '22%', top: '28%', size: '5px', delay: '0s' },
  { id: 2, left: '76%', top: '24%', size: '4px', delay: '0.2s' },
  { id: 3, left: '18%', top: '68%', size: '4px', delay: '0.35s' },
  { id: 4, left: '80%', top: '66%', size: '5px', delay: '0.15s' },
  { id: 5, left: '50%', top: '18%', size: '3px', delay: '0.25s' },
]

onMounted(() => {
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
  const displayDuration = reducedMotion ? 180 : 760
  const fadeDuration = reducedMotion ? 120 : 320

  fadeTimer = window.setTimeout(() => {
    fadingOut.value = true
    hideTimer = window.setTimeout(() => {
      visible.value = false
    }, fadeDuration)
  }, displayDuration)
})

onUnmounted(() => {
  if (fadeTimer !== null) window.clearTimeout(fadeTimer)
  if (hideTimer !== null) window.clearTimeout(hideTimer)
})
</script>

<template>
  <div
    v-if="visible"
    role="status"
    aria-live="polite"
    aria-label="Loading portfolio"
    class="fixed inset-0 z-50 flex flex-col items-center justify-center px-6 bg-gradient-to-b from-[#FBF8FF] via-[#F4ECFF] to-[#F8F2FF] dark:from-[#171126] dark:via-[#211833] dark:to-[#171126] transition-opacity duration-300"
    :class="fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'"
  >
    <!-- Soft purple ambient halo -->
    <div
      class="pointer-events-none absolute h-64 w-64 rounded-full bg-[#A78BFA]/25 dark:bg-[#C4A1FF]/18 blur-[90px]"
      aria-hidden="true"
    />

    <!-- Subtle floating purple stars/particles -->
    <span
      v-for="s in SPARKS"
      :key="s.id"
      class="splash-spark pointer-events-none absolute rounded-full bg-[#A78BFA] dark:bg-[#E0B7FF]"
      :style="{
        left: s.left,
        top: s.top,
        width: s.size,
        height: s.size,
        animationDelay: s.delay,
      }"
      aria-hidden="true"
    />

    <div class="splash-card relative flex flex-col items-center text-center space-y-4">
      <BrandMonogram size="lg" />

      <div class="space-y-1">
        <p class="font-display text-lg sm:text-xl font-bold tracking-tight text-[#302342] dark:text-[#FAF7FF]">
          {{ PROFILE.name }}
        </p>
        <p class="font-mono text-xs text-[#786A8C] dark:text-[#C6B9D8]">
          Loading software systems portfolio…
        </p>
      </div>

      <div
        class="h-1 w-32 overflow-hidden rounded-full bg-purple-200/70 dark:bg-[#34264F]"
        aria-hidden="true"
      >
        <div
          class="splash-bar h-full rounded-full bg-gradient-to-r from-[#A78BFA] via-[#C4A1FF] to-[#E0B7FF]"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
@keyframes splashReveal {
  from {
    opacity: 0;
    transform: scale(0.94) translateY(8px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

@keyframes splashSpark {
  0%,
  100% {
    opacity: 0.25;
    transform: translateY(0) scale(0.9);
  }
  50% {
    opacity: 0.9;
    transform: translateY(-6px) scale(1.2);
  }
}

@keyframes splashBar {
  from {
    width: 18%;
  }
  to {
    width: 100%;
  }
}

.splash-card {
  animation: splashReveal 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.splash-spark {
  animation: splashSpark 2s ease-in-out infinite;
}

.splash-bar {
  animation: splashBar 0.72s ease-out forwards;
}

@media (prefers-reduced-motion: reduce) {
  .splash-card,
  .splash-spark,
  .splash-bar {
    animation: none;
  }
  .splash-bar {
    width: 100%;
  }
}
</style>

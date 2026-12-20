<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

interface BroadcastHeadline {
  category: string
  text: string
}

const HEADLINES: BroadcastHeadline[] = [
  { category: 'SKILLS', text: 'SKILL UPDATE — SOFTWARE ENGINEERING' },
  { category: 'FOCUS', text: 'FOCUS AREA — ARTIFICIAL INTELLIGENCE' },
  { category: 'FOCUS', text: 'EXPLORING — AGENTIC AI ENGINEERING' },
  { category: 'SYSTEMS', text: 'SYSTEMS — LINUX • DOCKER • CLOUD' },
  { category: 'CLOUD', text: 'NETWORKING — AWS & DEVOPS FOUNDATIONS' },
  { category: 'MISSION', text: 'MISSION — BUILDING INTELLIGENT SYSTEMS' },
  { category: 'CAREER', text: 'CAREER GOAL — SOFTWARE SYSTEMS ENGINEERING' },
]

const currentIndex = ref(0)
let timer: number | null = null

onMounted(() => {
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
  if (reducedMotion) return
  timer = window.setInterval(() => {
    currentIndex.value = (currentIndex.value + 1) % HEADLINES.length
  }, 4200)
})

onUnmounted(() => {
  if (timer !== null) window.clearInterval(timer)
})
</script>

<template>
  <div
    class="mt-10 sm:mt-12 pt-4 border-t border-[#7653B8]/20 dark:border-[#B9A0F5]/18"
    aria-label="Skills and career goals broadcast"
  >
    <div
      class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#7653B8]/20 dark:border-[#B9A0F5]/18 bg-white/55 dark:bg-[#15132E]/65 px-3.5 py-2.5 backdrop-blur-md"
    >
      <!-- Left: LIVE / TRANSMISSION indicator + Animated Headline -->
      <div class="flex items-center gap-3 min-w-0 flex-1">
        <span
          class="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#7653B8]/30 dark:border-[#8BBFEA]/30 bg-[#7653B8]/10 dark:bg-[#8BBFEA]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6D28D9] dark:text-[#8BBFEA]"
        >
          <span class="broadcast-pulse h-1.5 w-1.5 rounded-full bg-[#7C3AED] dark:bg-[#8BBFEA]" />
          <span>LIVE</span>
        </span>

        <!-- Thin Animated Signal Line -->
        <span
          class="hidden sm:block relative h-px w-10 shrink-0 overflow-hidden bg-[#7653B8]/25 dark:bg-[#B9A0F5]/25"
          aria-hidden="true"
        >
          <span class="broadcast-signal absolute inset-y-0 left-0 w-5 bg-gradient-to-r from-transparent via-[#7C3AED] dark:via-[#8BBFEA] to-transparent" />
        </span>

        <!-- Smooth Slide-Up / Fade-In Headline Transition -->
        <div class="relative min-h-[1.35rem] flex-1 overflow-hidden flex items-center">
          <Transition name="broadcast-slide" mode="out-in">
            <div
              :key="currentIndex"
              class="flex flex-wrap items-center gap-2 min-w-0"
            >
              <span
                class="rounded-md border border-[#7653B8]/25 dark:border-[#B9A0F5]/25 bg-[#F1ECFF]/80 dark:bg-[#493080]/40 px-1.5 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#6D28D9] dark:text-[#B9A0F5]"
              >
                {{ HEADLINES[currentIndex].category }}
              </span>
              <span class="font-mono text-[11px] sm:text-xs font-medium tracking-[0.12em] text-[#302B40] dark:text-[#E2D4FF] truncate">
                {{ HEADLINES[currentIndex].text }}
              </span>
            </div>
          </Transition>
        </div>
      </div>

      <!-- Right: Subtle Progress Dots -->
      <div class="hidden md:flex items-center gap-1.5 shrink-0" aria-hidden="true">
        <span
          v-for="(item, idx) in HEADLINES"
          :key="item.text"
          class="h-1 rounded-full transition-all duration-300"
          :class="
            idx === currentIndex
              ? 'w-4 bg-[#7C3AED] dark:bg-[#8BBFEA]'
              : 'w-1.5 bg-[#7653B8]/30 dark:bg-[#B9A0F5]/25'
          "
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
@keyframes livePulse {
  0%,
  100% {
    opacity: 0.45;
    transform: scale(0.85);
  }
  50% {
    opacity: 1;
    transform: scale(1.2);
  }
}

@keyframes signalSweep {
  from {
    transform: translateX(-100%);
  }
  to {
    transform: translateX(220%);
  }
}

.broadcast-pulse {
  animation: livePulse 2.2s ease-in-out infinite;
}

.broadcast-signal {
  animation: signalSweep 2.6s linear infinite;
}

.broadcast-slide-enter-active,
.broadcast-slide-leave-active {
  transition: opacity 0.35s cubic-bezier(0.22, 1, 0.36, 1), transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

.broadcast-slide-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.broadcast-slide-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@media (prefers-reduced-motion: reduce) {
  .broadcast-pulse,
  .broadcast-signal {
    animation: none;
  }
  .broadcast-slide-enter-active,
  .broadcast-slide-leave-active {
    transition: none;
  }
}
</style>

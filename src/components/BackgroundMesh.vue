<script setup lang="ts">
interface StarSpec {
  id: number
  left: string
  top: string
  size: string
  delay: string
  duration: string
  tone: 'blue' | 'violet' | 'white'
}

interface ParticleSpec {
  id: number
  left: string
  top: string
  size: string
  delay: string
  duration: string
}

const STARS: StarSpec[] = [
  { id: 1, left: '6%', top: '12%', size: '2px', delay: '0.2s', duration: '3.6s', tone: 'white' },
  { id: 2, left: '14%', top: '28%', size: '2.5px', delay: '1.4s', duration: '4.8s', tone: 'blue' },
  { id: 3, left: '22%', top: '9%', size: '1.5px', delay: '2.1s', duration: '3.2s', tone: 'violet' },
  { id: 4, left: '31%', top: '21%', size: '2px', delay: '0.7s', duration: '5.1s', tone: 'white' },
  { id: 5, left: '42%', top: '15%', size: '3px', delay: '1.9s', duration: '4.3s', tone: 'blue' },
  { id: 6, left: '54%', top: '8%', size: '2px', delay: '0.4s', duration: '3.9s', tone: 'white' },
  { id: 7, left: '63%', top: '24%', size: '2.5px', delay: '2.8s', duration: '5.4s', tone: 'violet' },
  { id: 8, left: '74%', top: '14%', size: '2px', delay: '1.1s', duration: '4.1s', tone: 'white' },
  { id: 9, left: '84%', top: '19%', size: '3px', delay: '0.9s', duration: '4.6s', tone: 'blue' },
  { id: 10, left: '92%', top: '11%', size: '2px', delay: '2.4s', duration: '3.7s', tone: 'white' },
  { id: 11, left: '9%', top: '52%', size: '2px', delay: '1.6s', duration: '4.9s', tone: 'violet' },
  { id: 12, left: '19%', top: '67%', size: '2.5px', delay: '0.3s', duration: '3.8s', tone: 'blue' },
  { id: 13, left: '35%', top: '58%', size: '1.5px', delay: '2.5s', duration: '4.4s', tone: 'white' },
  { id: 14, left: '48%', top: '44%', size: '2px', delay: '1.2s', duration: '5.2s', tone: 'blue' },
  { id: 15, left: '61%', top: '62%', size: '2.5px', delay: '0.6s', duration: '3.5s', tone: 'white' },
  { id: 16, left: '76%', top: '49%', size: '2px', delay: '2.2s', duration: '4.7s', tone: 'violet' },
  { id: 17, left: '88%', top: '64%', size: '3px', delay: '1.5s', duration: '5.0s', tone: 'blue' },
  { id: 18, left: '12%', top: '84%', size: '2px', delay: '0.8s', duration: '4.2s', tone: 'white' },
  { id: 19, left: '39%', top: '82%', size: '2.5px', delay: '2.7s', duration: '3.9s', tone: 'blue' },
  { id: 20, left: '68%', top: '87%', size: '2px', delay: '1.3s', duration: '4.5s', tone: 'violet' },
  { id: 21, left: '85%', top: '81%', size: '2px', delay: '0.5s', duration: '3.4s', tone: 'white' },
]

const PARTICLES: ParticleSpec[] = [
  { id: 1, left: '16%', top: '38%', size: '4px', delay: '0s', duration: '14s' },
  { id: 2, left: '34%', top: '72%', size: '5px', delay: '2s', duration: '18s' },
  { id: 3, left: '56%', top: '30%', size: '4px', delay: '4s', duration: '16s' },
  { id: 4, left: '72%', top: '74%', size: '5px', delay: '1s', duration: '20s' },
  { id: 5, left: '86%', top: '42%', size: '4px', delay: '3s', duration: '15s' },
]
</script>

<template>
  <div class="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
    <!-- Light mode: airy lavender off-white sky (#FAF8FF -> #F1ECFF -> #F8F5FF) -->
    <!-- Dark mode: midnight navy / slate canvas (#101827 -> #172235 -> #101827) -->
    <div
      class="absolute inset-0 bg-gradient-to-b from-[#FAF8FF] via-[#F1ECFF] to-[#F8F5FF] dark:from-[#101827] dark:via-[#172235] dark:to-[#101827] transition-colors duration-500"
    />

    <!-- Soft ambient nebula glows (active in both light & dark modes) -->
    <div
      class="animate-pulse-glow absolute -top-40 -left-24 h-[30rem] w-[30rem] rounded-full bg-[#A78BFA]/26 dark:bg-[#A78BFA]/14 blur-[130px]"
    />
    <div
      class="animate-float-slow absolute top-1/4 -right-28 h-[32rem] w-[32rem] rounded-full bg-[#93C5FD]/28 dark:bg-[#93C5FD]/14 blur-[140px]"
    />
    <div
      class="animate-pulse-glow absolute bottom-[-8rem] left-1/3 h-[24rem] w-[28rem] rounded-full bg-[#E9D5FF]/45 dark:bg-[#24334D]/55 blur-[130px]"
    />

    <!-- Subtle orbital coordinate grid -->
    <div
      class="absolute inset-0 opacity-[0.045] dark:opacity-[0.06]"
      style="
        background-image:
          linear-gradient(to right, rgba(147, 197, 253, 0.35) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(167, 139, 250, 0.35) 1px, transparent 1px);
        background-size: 64px 64px;
        mask-image: radial-gradient(ellipse 80% 70% at 50% 30%, black 30%, transparent 100%);
        -webkit-mask-image: radial-gradient(ellipse 80% 70% at 50% 30%, black 30%, transparent 100%);
      "
    />

    <!-- Varied-interval twinkling stars (clearly visible in both dark and light modes) -->
    <span
      v-for="star in STARS"
      :key="star.id"
      class="space-star absolute rounded-full"
      :class="
        star.tone === 'blue'
          ? 'bg-[#60A5FA]/80 dark:bg-[#93C5FD]'
          : star.tone === 'violet'
            ? 'bg-[#8B5CF6]/75 dark:bg-[#A78BFA]'
            : 'bg-[#A78BFA]/70 dark:bg-[#F8FAFC]'
      "
      :style="{
        left: star.left,
        top: star.top,
        width: star.size,
        height: star.size,
        animationDelay: star.delay,
        animationDuration: star.duration,
      }"
    />

    <!-- Slowly drifting cosmic dust particles -->
    <span
      v-for="p in PARTICLES"
      :key="p.id"
      class="space-particle absolute rounded-full bg-[#8B5CF6]/45 dark:bg-[#93C5FD]/40 blur-[0.5px]"
      :style="{
        left: p.left,
        top: p.top,
        width: p.size,
        height: p.size,
        animationDelay: p.delay,
        animationDuration: p.duration,
      }"
    />

    <!-- Occasional subtle shooting star -->
    <span class="shooting-star" />
  </div>
</template>

<style scoped>
@keyframes starTwinkle {
  0%,
  100% {
    opacity: 0.2;
    transform: scale(0.9);
  }
  50% {
    opacity: 0.9;
    transform: scale(1.2);
  }
}

@keyframes particleDrift {
  0%,
  100% {
    transform: translate3d(0, 0, 0);
    opacity: 0.25;
  }
  50% {
    transform: translate3d(18px, -22px, 0);
    opacity: 0.65;
  }
}

@keyframes shootingStar {
  0%,
  82% {
    opacity: 0;
    transform: translate3d(0, 0, 0) rotate(-28deg);
  }
  85% {
    opacity: 0.75;
  }
  94% {
    opacity: 0;
    transform: translate3d(-260px, 140px, 0) rotate(-28deg);
  }
  100% {
    opacity: 0;
    transform: translate3d(-260px, 140px, 0) rotate(-28deg);
  }
}

.space-star {
  animation-name: starTwinkle;
  animation-timing-function: ease-in-out;
  animation-iteration-count: infinite;
}

.space-particle {
  animation-name: particleDrift;
  animation-timing-function: ease-in-out;
  animation-iteration-count: infinite;
}

.shooting-star {
  position: absolute;
  top: 14%;
  right: 12%;
  width: 72px;
  height: 1.5px;
  border-radius: 9999px;
  background: linear-gradient(90deg, rgba(167, 139, 250, 0.85), transparent);
  animation: shootingStar 16s linear infinite;
}

@media (prefers-reduced-motion: reduce) {
  .space-star,
  .space-particle,
  .shooting-star {
    animation: none;
  }
  .shooting-star {
    opacity: 0;
  }
}
</style>

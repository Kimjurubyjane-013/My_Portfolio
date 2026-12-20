<script setup lang="ts">
interface StarSpec {
  id: number
  left: string
  top: string
  size: string
  delay: string
  duration: string
}

interface ShootingStarSpec {
  id: number
  left: string
  top: string
  width: string
  angle: string
  delay: string
  duration: string
}

const STARS: StarSpec[] = [
  { id: 1, left: '8%', top: '14%', size: '2px', delay: '0s', duration: '3.6s' },
  { id: 2, left: '21%', top: '11%', size: '2.5px', delay: '1.2s', duration: '4.4s' },
  { id: 3, left: '36%', top: '18%', size: '2px', delay: '2.1s', duration: '3.9s' },
  { id: 4, left: '53%', top: '13%', size: '2.5px', delay: '0.7s', duration: '4.2s' },
  { id: 5, left: '14%', top: '48%', size: '2px', delay: '1.8s', duration: '3.8s' },
  { id: 6, left: '43%', top: '64%', size: '2px', delay: '0.4s', duration: '4.6s' },
  { id: 7, left: '62%', top: '78%', size: '2.5px', delay: '2.5s', duration: '3.7s' },
  { id: 8, left: '27%', top: '83%', size: '2px', delay: '1.4s', duration: '4.1s' },
  { id: 9, left: '89%', top: '68%', size: '2px', delay: '0.9s', duration: '4.0s' },
]

const SPARKLES = [
  { id: 1, left: '12%', top: '52%', size: '12px', delay: '0.5s' },
  { id: 2, left: '66%', top: '76%', size: '14px', delay: '1.8s' },
]

const SHOOTING_STARS: ShootingStarSpec[] = [
  { id: 1, left: '62%', top: '10%', width: '110px', angle: '-28deg', delay: '1.8s', duration: '13s' },
  { id: 2, left: '88%', top: '26%', width: '92px', angle: '-22deg', delay: '8.5s', duration: '17s' },
  { id: 3, left: '44%', top: '6%', width: '84px', angle: '-32deg', delay: '15s', duration: '21s' },
]
</script>

<template>
  <!-- Unified Cinematic Cosmic Universe (identical composition in Light & Dark Modes) -->
  <div
    class="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#FAF8FF] dark:bg-[#0B1020]"
    aria-hidden="true"
  >
    <!-- Light Mode Cosmic Scene (realistic right-side planet + softened nebula density) -->
    <img
      src="/assets/bg/cosmic-light.jpg"
      alt=""
      class="cosmic-scene block dark:hidden h-full w-full object-cover object-[74%_center] sm:object-right opacity-[0.9]"
    />

    <!-- Dark Mode Cosmic Scene (realistic right-side planet + softened nebula density) -->
    <img
      src="/assets/bg/cosmic-dark.jpg"
      alt=""
      class="cosmic-scene hidden dark:block h-full w-full object-cover object-[74%_center] sm:object-right opacity-[0.9]"
    />

    <!-- Subtle Right-Side Cloud Density Softener -->
    <div
      class="absolute inset-0 bg-gradient-to-l from-[#FAF8FF]/14 via-transparent to-transparent dark:from-[#0B1020]/18 dark:via-transparent dark:to-transparent"
    />

    <!-- Occasional Diagonal Shooting Stars (behind all content) -->
    <div
      v-for="s in SHOOTING_STARS"
      :key="s.id"
      class="shooting-star-track absolute"
      :style="{
        left: s.left,
        top: s.top,
        transform: `rotate(${s.angle})`,
      }"
    >
      <span
        class="shooting-star block h-[1.5px] rounded-full"
        :style="{
          width: s.width,
          animationDelay: s.delay,
          animationDuration: s.duration,
        }"
      />
    </div>

    <!-- Subtle Left-Edge Readability Scrim (keeps left typography crisp while keeping right planet vivid) -->
    <div
      class="absolute inset-0 bg-[#FAF8FF]/22 dark:bg-[#0B1020]/22 sm:bg-transparent sm:bg-gradient-to-r sm:from-[#FAF8FF]/45 sm:via-transparent sm:to-transparent dark:sm:from-[#0B1020]/45 dark:sm:via-transparent dark:sm:to-transparent"
    />

    <!-- Gentle Twinkling Stars -->
    <span
      v-for="star in STARS"
      :key="star.id"
      class="space-star absolute rounded-full bg-[#7653B8]/65 dark:bg-[#E0F2FE]"
      :style="{
        left: star.left,
        top: star.top,
        width: star.size,
        height: star.size,
        animationDelay: star.delay,
        animationDuration: star.duration,
      }"
    />

    <!-- Subtle 4-Point Sparkles -->
    <svg
      v-for="sp in SPARKLES"
      :key="sp.id"
      viewBox="0 0 24 24"
      class="space-star absolute text-[#7653B8]/50 dark:text-[#B9A0F5]/80"
      :style="{
        left: sp.left,
        top: sp.top,
        width: sp.size,
        height: sp.size,
        animationDelay: sp.delay,
        animationDuration: '4.6s',
      }"
      fill="currentColor"
    >
      <path d="M12 2 L14.2 9.8 L22 12 L14.2 14.2 L12 22 L9.8 14.2 L2 12 L9.8 9.8 Z" />
    </svg>
  </div>
</template>

<style scoped>
:global(:root) {
  --planet-lit: #F5F0FF;
  --planet-mid: #D8C7FA;
  --planet-shadow: #A98CE8;
  --planet-deep: #7E62C4;
  --shoot-head: #7C3AED;
  --shoot-mid: rgba(139, 92, 246, 0.55);
  --shoot-tail: rgba(96, 165, 250, 0);
}

:global(html.dark) {
  --planet-lit: #D8C9FB;
  --planet-mid: #7653B8;
  --planet-shadow: #3B256B;
  --planet-deep: #15132E;
  --shoot-head: #F8FAFC;
  --shoot-mid: rgba(139, 191, 234, 0.78);
  --shoot-tail: rgba(185, 160, 245, 0);
}

@keyframes cosmicDrift {
  0%,
  100% {
    transform: scale(1.01) translate3d(0, 0, 0);
  }
  50% {
    transform: scale(1.035) translate3d(-0.5%, -0.35%, 0);
  }
}

@keyframes planetGlowPulse {
  0%,
  100% {
    opacity: 0.45;
  }
  50% {
    opacity: 0.78;
  }
}

@keyframes starTwinkle {
  0%,
  100% {
    opacity: 0.22;
    transform: scale(0.9);
  }
  50% {
    opacity: 0.92;
    transform: scale(1.18);
  }
}

@keyframes shootingMeteor {
  0%,
  78% {
    opacity: 0;
    transform: translate3d(0, 0, 0);
  }
  82% {
    opacity: 0.92;
  }
  92% {
    opacity: 0;
    transform: translate3d(-340px, 0, 0);
  }
  100% {
    opacity: 0;
    transform: translate3d(-340px, 0, 0);
  }
}

.cosmic-scene {
  animation: cosmicDrift 28s ease-in-out infinite;
  will-change: transform;
}

.planet-glow {
  animation: planetGlowPulse 9s ease-in-out infinite;
}

.space-star {
  animation-name: starTwinkle;
  animation-timing-function: ease-in-out;
  animation-iteration-count: infinite;
}

.shooting-star {
  position: relative;
  background: linear-gradient(90deg, var(--shoot-head) 0%, var(--shoot-mid) 35%, var(--shoot-tail) 100%);
  animation-name: shootingMeteor;
  animation-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
  animation-iteration-count: infinite;
  opacity: 0;
}

.shooting-star::before {
  content: '';
  position: absolute;
  left: -1px;
  top: 50%;
  width: 3.5px;
  height: 3.5px;
  border-radius: 9999px;
  transform: translateY(-50%);
  background: var(--shoot-head);
  box-shadow: 0 0 8px var(--shoot-mid);
}

@media (prefers-reduced-motion: reduce) {
  .cosmic-scene,
  .planet-glow,
  .space-star,
  .shooting-star {
    animation: none;
    transform: none;
  }
  .shooting-star {
    opacity: 0;
  }
}
</style>

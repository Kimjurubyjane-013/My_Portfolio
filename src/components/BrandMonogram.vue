<script setup lang="ts">
import { useId } from 'vue'

defineProps<{
  size?: 'sm' | 'md' | 'lg' | 'hero'
  /**
   * 'laser' -> Navbar small JHPH rotating luminous laser orbit + leading point.
   * 'aura'  -> Hero large JHPH breathing glow, flowing gradient, gentle light sweep & subtle float.
   * 'none'  -> Static crisp mark (Footer, SplashScreen).
   */
  animation?: 'none' | 'laser' | 'aura'
}>()

const uid = useId()
</script>

<template>
  <span
    class="relative inline-flex items-center justify-center select-none"
    :class="[
      size === 'hero'
        ? 'h-24 w-56 sm:h-28 sm:w-64'
        : size === 'lg'
          ? 'h-24 w-52'
          : size === 'sm'
            ? 'h-9 w-20'
            : 'h-10 w-24',
      animation === 'aura' ? 'hero-aura-wrap' : '',
    ]"
  >
    <!-- Soft breathing halo behind Hero monogram (aura mode only) -->
    <span
      v-if="animation === 'aura'"
      class="hero-aura-glow pointer-events-none absolute inset-x-4 inset-y-3 rounded-full bg-gradient-to-r from-[#7653B8]/28 via-[#B9A0F5]/22 to-[#8BBFEA]/28 blur-xl"
      aria-hidden="true"
    />

    <!-- Aurora Orbit Custom SVG Wordmark -->
    <svg
      viewBox="0 0 240 100"
      class="relative h-full w-full overflow-visible"
      fill="none"
      role="img"
      aria-label="JHPH Aurora Orbit monogram"
    >
      <defs>
        <!-- Static gradient for Navbar / Footer / Splash -->
        <linearGradient
          v-if="animation !== 'aura'"
          :id="`auroraText-${uid}`"
          x1="28"
          y1="26"
          x2="212"
          y2="74"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" style="stop-color: var(--aurora-stop-1)" />
          <stop offset="48%" style="stop-color: var(--aurora-stop-2)" />
          <stop offset="100%" style="stop-color: var(--aurora-stop-3)" />
        </linearGradient>

        <!-- Softly flowing gradient for Hero large monogram (aura mode) -->
        <linearGradient
          v-else
          :id="`auroraText-${uid}`"
          x1="0%"
          y1="20%"
          x2="100%"
          y2="80%"
        >
          <stop offset="0%" style="stop-color: var(--aurora-stop-1)">
            <animate attributeName="offset" values="-0.3;0.2;-0.3" dur="6s" repeatCount="indefinite" />
          </stop>
          <stop offset="50%" style="stop-color: var(--aurora-stop-2)">
            <animate attributeName="offset" values="0.3;0.7;0.3" dur="6s" repeatCount="indefinite" />
          </stop>
          <stop offset="100%" style="stop-color: var(--aurora-stop-3)">
            <animate attributeName="offset" values="0.8;1.2;0.8" dur="6s" repeatCount="indefinite" />
          </stop>
        </linearGradient>

        <linearGradient :id="`auroraOrbit-${uid}`" x1="12" y1="78" x2="228" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" style="stop-color: var(--aurora-orbit-1)" stop-opacity="0.18" />
          <stop offset="38%" style="stop-color: var(--aurora-orbit-1)" stop-opacity="0.82" />
          <stop offset="72%" style="stop-color: var(--aurora-orbit-2)" stop-opacity="0.95" />
          <stop offset="100%" style="stop-color: var(--aurora-orbit-2)" stop-opacity="0.2" />
        </linearGradient>

        <linearGradient :id="`auroraLaser-${uid}`" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style="stop-color: var(--aurora-orbit-1)" stop-opacity="0" />
          <stop offset="55%" style="stop-color: var(--aurora-orbit-1)" stop-opacity="0.85" />
          <stop offset="90%" style="stop-color: var(--aurora-orbit-2)" stop-opacity="0.98" />
          <stop offset="100%" stop-color="#E0F2FE" stop-opacity="1" />
        </linearGradient>

        <linearGradient :id="`auraSweep-${uid}`" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0" />
          <stop offset="50%" stop-color="#E0F2FE" stop-opacity="0.6" />
          <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0" />
        </linearGradient>

        <clipPath :id="`jhphLettersClip-${uid}`">
          <g transform="skewX(-11)">
            <path d="M51 31 H83 L80 37 H71 V59 C71 66.5 65.5 70 57 70 C50.5 70 46 67 44 62 L51 59.5 C52 62.2 54.2 63.5 57.2 63.5 C61.2 63.5 63.5 61.5 63.5 57.8 V37 H48.5 L51 31 Z" />
            <path d="M89 31 H97 V46.5 H118.5 V31 H126.5 V69 H118.5 V53 H97 V69 H89 V31 Z" />
            <path d="M135 31 H158 C166.5 31 171.5 35.5 171.5 42.8 C171.5 50.2 166.5 54.8 158 54.8 H143 V69 H135 V31 Z M143 37 V48.5 H156.8 C161.2 48.5 163.8 46.4 163.8 42.8 C163.8 39.2 161.2 37 156.8 37 H143 Z" />
            <path d="M179 31 H187 V46.5 H208.5 V31 H216.5 V69 H208.5 V53 H187 V69 H179 V31 Z" />
          </g>
        </clipPath>
      </defs>

      <!-- Back half of sweeping orbital ring -->
      <ellipse
        cx="120"
        cy="51"
        rx="104"
        ry="25"
        transform="rotate(-14 120 51)"
        :stroke="`url(#auroraOrbit-${uid})`"
        :stroke-width="size === 'sm' ? 2.2 : 2"
        stroke-opacity="0.42"
      />

      <!-- Custom slightly-italic futuristic JHPH SVG letterforms (stationary & readable) -->
      <g
        transform="skewX(-11)"
        :fill="`url(#auroraText-${uid})`"
        :stroke="`url(#auroraText-${uid})`"
        stroke-width="0.6"
        stroke-linejoin="round"
      >
        <path d="M51 31 H83 L80 37 H71 V59 C71 66.5 65.5 70 57 70 C50.5 70 46 67 44 62 L51 59.5 C52 62.2 54.2 63.5 57.2 63.5 C61.2 63.5 63.5 61.5 63.5 57.8 V37 H48.5 L51 31 Z" />
        <path d="M89 31 H97 V46.5 H118.5 V31 H126.5 V69 H118.5 V53 H97 V69 H89 V31 Z" />
        <path d="M135 31 H158 C166.5 31 171.5 35.5 171.5 42.8 C171.5 50.2 166.5 54.8 158 54.8 H143 V69 H135 V31 Z M143 37 V48.5 H156.8 C161.2 48.5 163.8 46.4 163.8 42.8 C163.8 39.2 161.2 37 156.8 37 H143 Z" />
        <path d="M179 31 H187 V46.5 H208.5 V31 H216.5 V69 H208.5 V53 H187 V69 H179 V31 Z" />
      </g>

      <!-- Delicate light sweep clipped across the Hero JHPH letters (aura mode only) -->
      <g v-if="animation === 'aura'" :clip-path="`url(#jhphLettersClip-${uid})`">
        <rect
          x="-60"
          y="20"
          width="54"
          height="62"
          transform="skewX(-18)"
          :fill="`url(#auraSweep-${uid})`"
          class="hero-light-sweep"
        />
      </g>

      <!-- Front sweeping lower orbital arc -->
      <path
        d="M 24 73 C 56 87, 152 74, 219 31"
        :stroke="`url(#auroraOrbit-${uid})`"
        :stroke-width="size === 'sm' ? 2.4 : 2.1"
        stroke-linecap="round"
        opacity="0.88"
      />

      <!-- NAVBAR ONLY: Rotating luminous laser orbit + leading light point -->
      <g v-if="animation === 'laser'" transform="rotate(-14 120 51)">
        <ellipse
          cx="120"
          cy="51"
          rx="104"
          ry="25"
          fill="none"
          :stroke="`url(#auroraLaser-${uid})`"
          stroke-width="3"
          stroke-linecap="round"
          stroke-dasharray="110 315"
          class="nav-laser-arc"
        />
        <circle cx="0" cy="0" r="3.8" fill="#E0F2FE" class="nav-laser-head" />
      </g>

      <!-- Luminous 4-point star sparkle at upper orbital crest -->
      <g :class="animation === 'aura' ? 'hero-star-sparkle' : ''" transform="translate(105, 19)">
        <path
          d="M0 -8.5 L2 -2 L8.5 0 L2 2 L0 8.5 L-2 2 L-8.5 0 L-2 -2 Z"
          style="fill: var(--aurora-star)"
        />
      </g>

      <!-- Secondary subtle accent sparkle for Hero / Splash -->
      <g
        v-if="size === 'hero' || size === 'lg'"
        :class="animation === 'aura' ? 'hero-star-sparkle-delayed' : ''"
        transform="translate(198, 68)"
      >
        <path
          d="M0 -4.5 L1.1 -1.1 L4.5 0 L1.1 1.1 L0 4.5 L-1.1 1.1 L-4.5 0 L-1.1 -1.1 Z"
          style="fill: var(--aurora-orbit-2)"
          opacity="0.85"
        />
      </g>
    </svg>
  </span>
</template>

<style scoped>
:global(:root) {
  --aurora-stop-1: #6D28D9;
  --aurora-stop-2: #8B5CF6;
  --aurora-stop-3: #3B82F6;
  --aurora-orbit-1: #8B5CF6;
  --aurora-orbit-2: #60A5FA;
  --aurora-star: #7C3AED;
}

:global(html.dark) {
  --aurora-stop-1: #B9A0F5;
  --aurora-stop-2: #E2D4FF;
  --aurora-stop-3: #8BBFEA;
  --aurora-orbit-1: #B9A0F5;
  --aurora-orbit-2: #8BBFEA;
  --aurora-star: #E0F2FE;
}

/* Navbar laser orbit animation */
@keyframes navLaserSpin {
  from {
    stroke-dashoffset: 0;
  }
  to {
    stroke-dashoffset: -425;
  }
}

@keyframes navHeadOrbit {
  from {
    offset-distance: 0%;
  }
  to {
    offset-distance: 100%;
  }
}

.nav-laser-arc {
  animation: navLaserSpin 4.4s linear infinite;
}

.nav-laser-head {
  filter: drop-shadow(0 0 6px rgba(139, 191, 234, 0.95));
  offset-path: path('M 16 51 A 104 25 0 1 1 224 51 A 104 25 0 1 1 16 51');
  animation: navHeadOrbit 4.4s linear infinite;
}

/* Hero distinct animation: breathing glow + gentle float + occasional sparkle + light sweep */
@keyframes heroAuraFloat {
  0%,
  100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-4px);
  }
}

@keyframes heroAuraBreath {
  0%,
  100% {
    opacity: 0.45;
    transform: scale(0.96);
  }
  50% {
    opacity: 0.85;
    transform: scale(1.05);
  }
}

@keyframes heroLightSweep {
  0%,
  58% {
    transform: translateX(0) skewX(-18deg);
    opacity: 0;
  }
  66% {
    opacity: 0.9;
  }
  84% {
    transform: translateX(340px) skewX(-18deg);
    opacity: 0;
  }
  100% {
    transform: translateX(340px) skewX(-18deg);
    opacity: 0;
  }
}

@keyframes heroStarSparkle {
  0%,
  100% {
    opacity: 0.65;
  }
  50% {
    opacity: 1;
  }
}

.hero-aura-wrap {
  animation: heroAuraFloat 6.5s ease-in-out infinite;
}

.hero-aura-glow {
  animation: heroAuraBreath 5.2s ease-in-out infinite;
}

.hero-light-sweep {
  animation: heroLightSweep 6.8s ease-in-out infinite;
}

.hero-star-sparkle {
  animation: heroStarSparkle 3.6s ease-in-out infinite;
}

.hero-star-sparkle-delayed {
  animation: heroStarSparkle 4.4s ease-in-out 1.4s infinite;
}

@media (prefers-reduced-motion: reduce) {
  .nav-laser-arc,
  .nav-laser-head,
  .hero-aura-wrap,
  .hero-aura-glow,
  .hero-light-sweep,
  .hero-star-sparkle,
  .hero-star-sparkle-delayed {
    animation: none;
  }
  .hero-light-sweep {
    opacity: 0;
  }
}
</style>

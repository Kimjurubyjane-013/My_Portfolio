<script setup lang="ts">
/** 4Tasks visual: a notebook-style 2x2 grid of animated analytics panels. */
const bars = [18, 26, 21, 34, 29, 40]
</script>

<template>
  <svg
    class="viz-svg"
    viewBox="0 0 320 180"
    preserveAspectRatio="xMidYMid slice"
    role="img"
    aria-label="Notebook-style data science panels with scatter, bar, donut and line charts"
  >
    <defs>
      <linearGradient id="ft-bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#08143a" />
        <stop offset="1" stop-color="#05091d" />
      </linearGradient>
      <linearGradient id="ft-bar" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0" stop-color="#3b82f6" />
        <stop offset="1" stop-color="#22d3ee" />
      </linearGradient>
    </defs>
    <rect width="320" height="180" fill="url(#ft-bg)" />

    <!-- notebook chrome -->
    <g>
      <circle cx="22" cy="13" r="2.4" fill="#22d3ee" />
      <circle cx="31" cy="13" r="2.4" fill="#3b82f6" />
      <circle cx="40" cy="13" r="2.4" fill="#a78bfa" />
      <rect x="56" y="10.5" width="64" height="5" rx="2.5" fill="#1e3a6e" opacity="0.7" />
      <rect x="252" y="10.5" width="44" height="5" rx="2.5" fill="#22d3ee" opacity="0.35" />
    </g>

    <g fill="#0b1a3d" stroke="#1e4a8a" stroke-opacity="0.7" stroke-width="0.8">
      <rect x="24" y="26" width="128" height="64" rx="5" />
      <rect x="168" y="26" width="128" height="64" rx="5" />
      <rect x="24" y="98" width="128" height="64" rx="5" />
      <rect x="168" y="98" width="128" height="64" rx="5" />
    </g>

    <!-- panel 1: clustered scatter -->
    <g>
      <circle class="dot" cx="42" cy="80" r="2.2" fill="#22d3ee" />
      <circle class="dot d2" cx="48" cy="74" r="2.2" fill="#22d3ee" />
      <circle class="dot d3" cx="55" cy="79" r="2.2" fill="#22d3ee" />
      <circle class="dot d4" cx="46" cy="69" r="2.2" fill="#22d3ee" />
      <circle class="dot d2" cx="82" cy="62" r="2.2" fill="#3b82f6" />
      <circle class="dot d3" cx="90" cy="54" r="2.2" fill="#3b82f6" />
      <circle class="dot d4" cx="97" cy="60" r="2.2" fill="#3b82f6" />
      <circle class="dot" cx="86" cy="49" r="2.2" fill="#3b82f6" />
      <circle class="dot d3" cx="122" cy="46" r="2.2" fill="#a78bfa" />
      <circle class="dot" cx="130" cy="38" r="2.2" fill="#a78bfa" />
      <circle class="dot d4" cx="137" cy="44" r="2.2" fill="#a78bfa" />
      <circle class="dot d2" cx="126" cy="35" r="2.2" fill="#a78bfa" />
    </g>

    <!-- panel 2: growing bars + trend -->
    <g>
      <rect
        v-for="(h, i) in bars"
        :key="i"
        class="bar"
        :x="182 + i * 17"
        :y="82 - h"
        width="10"
        :height="h"
        rx="1.5"
        fill="url(#ft-bar)"
        :style="{ animationDelay: -i * 0.35 + 's' }"
      />
      <path d="M187 66L204 58L221 62L238 48L255 52L272 38" fill="none" stroke="#a78bfa" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" opacity="0.8" />
    </g>

    <!-- panel 3: donut + text lines -->
    <g>
      <circle cx="60" cy="130" r="17" fill="none" stroke="#1e3a6e" stroke-width="7" />
      <circle class="donut" cx="60" cy="130" r="17" fill="none" stroke="#22d3ee" stroke-width="7" stroke-dasharray="52 55" stroke-linecap="round" />
      <circle cx="60" cy="130" r="9" fill="#0b1a3d" />
      <rect x="92" y="116" width="46" height="4" rx="2" fill="#22d3ee" opacity="0.7" />
      <rect x="92" y="127" width="34" height="4" rx="2" fill="#3b82f6" opacity="0.7" />
      <rect x="92" y="138" width="40" height="4" rx="2" fill="#a78bfa" opacity="0.7" />
    </g>

    <!-- panel 4: sentiment line -->
    <g fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M182 140L198 128L214 136L230 118L246 130L262 112L282 120" stroke="#1e3a6e" stroke-width="1.2" />
      <path class="draw" d="M182 140L198 128L214 136L230 118L246 130L262 112L282 120" stroke="#22d3ee" stroke-width="1.6" />
      <path d="M182 150H282" stroke="#1e4a8a" stroke-width="0.6" />
    </g>
  </svg>
</template>

<style scoped>
svg {
  display: block;
  width: 100%;
  height: 100%;
}
.dot {
  animation: ft-dot 3.2s ease-in-out infinite;
}
.d2 { animation-delay: -0.8s; }
.d3 { animation-delay: -1.6s; }
.d4 { animation-delay: -2.4s; }
.bar {
  transform-box: fill-box;
  transform-origin: bottom;
  animation: ft-bar 4.2s ease-in-out infinite;
}
.donut {
  transform-box: fill-box;
  transform-origin: center;
  animation: ft-spin 14s linear infinite;
}
.draw {
  stroke-dasharray: 130;
  animation: ft-draw 4.5s ease-in-out infinite;
}

@keyframes ft-dot {
  0%, 100% { opacity: 0.5; }
  50% { opacity: 1; }
}
@keyframes ft-bar {
  0%, 100% { transform: scaleY(0.72); }
  50% { transform: scaleY(1); }
}
@keyframes ft-spin { to { transform: rotate(360deg); } }
@keyframes ft-draw {
  0% { stroke-dashoffset: 130; }
  55%, 100% { stroke-dashoffset: 0; }
}
</style>

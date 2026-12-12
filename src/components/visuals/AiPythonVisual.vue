<script setup lang="ts">
/** Module-01 visual: code lines "typing" on the left feeding a small neural network. */
const l1 = [50, 90, 130]
const l2 = [40, 75, 105, 140]
const l3 = [65, 115]
const codeLines = [
  { w: 52, c: '#a78bfa' },
  { w: 78, c: '#22d3ee' },
  { w: 64, c: '#3b82f6' },
  { w: 88, c: '#22d3ee' },
  { w: 46, c: '#a78bfa' },
  { w: 70, c: '#3b82f6' },
]
</script>

<template>
  <svg
    class="viz-svg"
    viewBox="0 0 320 180"
    preserveAspectRatio="xMidYMid slice"
    role="img"
    aria-label="Code editor lines feeding a small neural network"
  >
    <defs>
      <linearGradient id="ai-bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#0a1238" />
        <stop offset="1" stop-color="#05091d" />
      </linearGradient>
    </defs>
    <rect width="320" height="180" fill="url(#ai-bg)" />

    <!-- editor -->
    <rect x="20" y="28" width="122" height="124" rx="6" fill="#0b1a3d" stroke="#1e4a8a" stroke-opacity="0.7" stroke-width="0.8" />
    <g>
      <circle cx="31" cy="39" r="2" fill="#22d3ee" />
      <circle cx="39" cy="39" r="2" fill="#3b82f6" />
      <circle cx="47" cy="39" r="2" fill="#a78bfa" />
    </g>
    <g>
      <rect
        v-for="(ln, i) in codeLines"
        :key="i"
        class="code"
        :x="30 + (i % 3 === 1 ? 10 : 0)"
        :y="54 + i * 15"
        :width="ln.w"
        height="5"
        rx="2.5"
        :fill="ln.c"
        :style="{ animationDelay: -i * 0.55 + 's' }"
      />
    </g>

    <!-- bridge -->
    <path class="bridge" d="M142 90H178" stroke="#22d3ee" stroke-width="1.2" stroke-dasharray="3 5" stroke-linecap="round" />

    <!-- edges -->
    <g stroke="#4f78d8" stroke-opacity="0.3" stroke-width="0.7">
      <template v-for="(a, i) in l1" :key="'e1' + i">
        <path v-for="(b, j) in l2" :key="'e1' + i + j" :d="`M190 ${a}L236 ${b}`" />
      </template>
      <template v-for="(a, i) in l2" :key="'e2' + i">
        <path v-for="(b, j) in l3" :key="'e2' + i + j" :d="`M236 ${a}L282 ${b}`" />
      </template>
    </g>
    <g fill="none" stroke="#22d3ee" stroke-width="1.1" stroke-linecap="round">
      <path class="pulse" d="M190 50L236 75L282 65" />
      <path class="pulse p2" d="M190 130L236 105L282 115" />
    </g>

    <!-- nodes -->
    <g fill="#0b1a3d" stroke-width="1.4">
      <circle v-for="(y, i) in l1" :key="'n1' + i" class="node" :style="{ animationDelay: -i * 0.7 + 's' }" cx="190" :cy="y" r="5" stroke="#22d3ee" />
      <circle v-for="(y, i) in l2" :key="'n2' + i" class="node" :style="{ animationDelay: -0.4 - i * 0.6 + 's' }" cx="236" :cy="y" r="5" stroke="#3b82f6" />
      <circle v-for="(y, i) in l3" :key="'n3' + i" class="node" :style="{ animationDelay: -1 - i * 0.9 + 's' }" cx="282" :cy="y" r="5" stroke="#a78bfa" />
    </g>
  </svg>
</template>

<style scoped>
svg {
  display: block;
  width: 100%;
  height: 100%;
}
.code {
  transform-box: fill-box;
  transform-origin: left;
  animation: ai-type 5s ease-in-out infinite;
}
.bridge {
  animation: ai-dash 1.4s linear infinite;
}
.pulse {
  stroke-dasharray: 10 90;
  animation: ai-dash2 2.6s linear infinite;
}
.p2 {
  animation-delay: -1.3s;
}
.node {
  animation: ai-node 3.2s ease-in-out infinite;
}

@keyframes ai-type {
  0%, 100% { transform: scaleX(0.35); opacity: 0.55; }
  45%, 80% { transform: scaleX(1); opacity: 1; }
}
@keyframes ai-dash { to { stroke-dashoffset: -16; } }
@keyframes ai-dash2 { to { stroke-dashoffset: -100; } }
@keyframes ai-node {
  0%, 100% { fill: #0b1a3d; }
  50% { fill: #12356b; }
}
</style>

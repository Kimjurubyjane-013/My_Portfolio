<script setup lang="ts">
/** Task-Board visual: a kanban board where a card moves between columns. */
const cols = [24, 120, 216]
</script>

<template>
  <svg
    class="viz-svg"
    viewBox="0 0 320 180"
    preserveAspectRatio="xMidYMid slice"
    role="img"
    aria-label="Kanban-style task board with a card moving between columns"
  >
    <defs>
      <linearGradient id="tb-bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#0a1238" />
        <stop offset="1" stop-color="#05091d" />
      </linearGradient>
      <linearGradient id="tb-card" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#22d3ee" />
        <stop offset="1" stop-color="#8b5cf6" />
      </linearGradient>
    </defs>
    <rect width="320" height="180" fill="url(#tb-bg)" />

    <!-- columns -->
    <g v-for="(x, i) in cols" :key="i">
      <rect :x="x" y="22" width="80" height="140" rx="6" fill="#0b1a3d" stroke="#1e4a8a" stroke-opacity="0.65" stroke-width="0.8" />
      <rect :x="x + 8" y="30" :width="i === 0 ? 30 : i === 1 ? 38 : 26" height="5" rx="2.5" :fill="i === 0 ? '#3b82f6' : i === 1 ? '#a78bfa' : '#22d3ee'" opacity="0.85" />
    </g>

    <!-- static cards -->
    <g fill="#12275a" stroke="#27478a" stroke-width="0.6">
      <rect x="32" y="48" width="64" height="26" rx="4" />
      <rect x="32" y="82" width="64" height="26" rx="4" />
      <rect x="128" y="48" width="64" height="26" rx="4" />
      <rect x="224" y="48" width="64" height="26" rx="4" />
      <rect x="224" y="82" width="64" height="26" rx="4" />
    </g>
    <g fill="#4f78d8" opacity="0.6">
      <rect x="38" y="55" width="40" height="3.5" rx="1.7" />
      <rect x="38" y="64" width="26" height="3.5" rx="1.7" />
      <rect x="38" y="89" width="46" height="3.5" rx="1.7" />
      <rect x="38" y="98" width="22" height="3.5" rx="1.7" />
      <rect x="134" y="55" width="36" height="3.5" rx="1.7" />
      <rect x="134" y="64" width="44" height="3.5" rx="1.7" />
      <rect x="230" y="55" width="42" height="3.5" rx="1.7" />
      <rect x="230" y="64" width="24" height="3.5" rx="1.7" />
      <rect x="230" y="89" width="34" height="3.5" rx="1.7" />
      <rect x="230" y="98" width="38" height="3.5" rx="1.7" />
    </g>
    <path class="tick" d="M276 60L279 63L284 56" fill="none" stroke="#34d399" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />

    <!-- moving card -->
    <g class="mover">
      <rect x="32" y="116" width="64" height="26" rx="4" fill="#12275a" stroke="url(#tb-card)" stroke-width="1.2" />
      <rect x="38" y="123" width="42" height="3.5" rx="1.7" fill="#67e8f9" />
      <rect x="38" y="132" width="28" height="3.5" rx="1.7" fill="#a78bfa" />
    </g>
  </svg>
</template>

<style scoped>
svg {
  display: block;
  width: 100%;
  height: 100%;
}
.mover {
  animation: tb-move 7s ease-in-out infinite;
}
.tick {
  animation: tb-tick 7s ease-in-out infinite;
}

@keyframes tb-move {
  0%, 12% { transform: translate(0, 0); }
  36%, 52% { transform: translate(96px, -34px); }
  76%, 100% { transform: translate(192px, 0); }
}
@keyframes tb-tick {
  0%, 70% { opacity: 0.35; }
  80%, 100% { opacity: 1; }
}
</style>

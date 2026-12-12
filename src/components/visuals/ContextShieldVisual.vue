<script setup lang="ts">
/**
 * ContextShield visual: a central security core wrapped in translucent hexagonal
 * defense layers, a neural mesh, threat markers and encrypted data streams.
 * Pure SVG + CSS animation (disabled automatically under prefers-reduced-motion).
 */
</script>

<template>
  <svg
    class="viz-svg"
    viewBox="0 0 320 180"
    preserveAspectRatio="xMidYMid slice"
    role="img"
    aria-label="Abstract AI security core with layered defenses and encrypted data streams"
  >
    <defs>
      <radialGradient id="cs-bg" cx="50%" cy="50%" r="75%">
        <stop offset="0" stop-color="#0c1d46" />
        <stop offset="1" stop-color="#040815" />
      </radialGradient>
      <radialGradient id="cs-core">
        <stop offset="0" stop-color="#ecfeff" />
        <stop offset="0.35" stop-color="#22d3ee" />
        <stop offset="1" stop-color="#22d3ee" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="cs-sweep" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#22d3ee" stop-opacity="0.5" />
        <stop offset="1" stop-color="#22d3ee" stop-opacity="0" />
      </linearGradient>
      <linearGradient id="cs-layer" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#22d3ee" stop-opacity="0.14" />
        <stop offset="1" stop-color="#8b5cf6" stop-opacity="0.1" />
      </linearGradient>
    </defs>

    <rect width="320" height="180" fill="url(#cs-bg)" />

    <!-- faint grid -->
    <g stroke="#1e3a6e" stroke-opacity="0.25" stroke-width="0.5">
      <path d="M0 45H320M0 90H320M0 135H320M80 0V180M160 0V180M240 0V180" />
    </g>

    <!-- encrypted data streams -->
    <g fill="none" stroke="#22d3ee" stroke-width="1" stroke-opacity="0.55" stroke-linecap="round">
      <path class="flow" d="M0 90H90" />
      <path class="flow f2" d="M230 90H320" />
      <path class="flow f3" d="M0 160L125 150.6" />
      <path class="flow f4" d="M320 22L195 29.4" />
    </g>

    <!-- neural mesh -->
    <g stroke="#6d8bff" stroke-opacity="0.28" stroke-width="0.7" fill="none">
      <path d="M60 40L48 100L70 150M260 38L272 92L252 148M160 16L60 40M160 16L260 38M160 166L70 150M160 166L252 148" />
      <path stroke-opacity="0.18" d="M60 40L160 90M48 100L160 90M70 150L160 90M260 38L160 90M272 92L160 90M252 148L160 90M160 16L160 90M160 166L160 90" />
    </g>
    <g>
      <circle class="node" cx="60" cy="40" r="2.6" fill="#67e8f9" />
      <circle class="node n2" cx="48" cy="100" r="2.6" fill="#a78bfa" />
      <circle class="node n3" cx="70" cy="150" r="2.6" fill="#67e8f9" />
      <circle class="node n4" cx="260" cy="38" r="2.6" fill="#a78bfa" />
      <circle class="node n5" cx="272" cy="92" r="2.6" fill="#67e8f9" />
      <circle class="node n6" cx="252" cy="148" r="2.6" fill="#a78bfa" />
      <circle class="node n2" cx="160" cy="16" r="2.6" fill="#67e8f9" />
      <circle class="node n4" cx="160" cy="166" r="2.6" fill="#67e8f9" />
    </g>

    <!-- transparent defensive layers -->
    <g class="layer-a" fill="url(#cs-layer)" stroke="#22d3ee" stroke-opacity="0.55" stroke-width="0.9">
      <polygon points="230,90 195,150.6 125,150.6 90,90 125,29.4 195,29.4" />
      <g stroke-opacity="0.9" fill="#22d3ee">
        <circle cx="230" cy="90" r="1.6" />
        <circle cx="90" cy="90" r="1.6" />
        <circle cx="160" cy="29.4" r="1.6" stroke="none" />
      </g>
    </g>
    <g
      class="layer-b"
      fill="url(#cs-layer)"
      stroke="#8b5cf6"
      stroke-opacity="0.65"
      stroke-width="0.9"
      stroke-dasharray="14 5"
    >
      <polygon points="208,90 184,131.6 136,131.6 112,90 136,48.4 184,48.4" />
    </g>
    <g fill="none" stroke="#22d3ee" stroke-opacity="0.5" stroke-width="0.8">
      <polygon points="188,90 174,114.2 146,114.2 132,90 146,65.8 174,65.8" />
    </g>

    <!-- scanning sweep -->
    <g class="sweep">
      <path d="M160 90L230 90A70 70 0 0 1 220.6 125Z" fill="url(#cs-sweep)" />
      <path d="M160 90L230 90" stroke="#67e8f9" stroke-opacity="0.7" stroke-width="0.8" />
    </g>

    <!-- security core -->
    <circle class="core-glow" cx="160" cy="90" r="26" fill="url(#cs-core)" />
    <circle cx="160" cy="90" r="9" fill="#06202e" stroke="#67e8f9" stroke-width="1.2" />
    <circle cx="160" cy="90" r="3.4" fill="#ecfeff" />

    <!-- threat indicators (intercepted at the perimeter) -->
    <g>
      <g transform="translate(28 62)">
        <circle class="threat-ring" r="4" fill="none" stroke="#fb7185" stroke-width="1" />
        <path d="M0 -3L3 0L0 3L-3 0Z" fill="#fb7185" />
      </g>
      <g transform="translate(294 126)">
        <circle class="threat-ring t2" r="4" fill="none" stroke="#fb7185" stroke-width="1" />
        <path d="M0 -3L3 0L0 3L-3 0Z" fill="#fb7185" />
      </g>
      <path d="M33 64L88 86M289 124L232 94" stroke="#fb7185" stroke-opacity="0.35" stroke-dasharray="2 4" fill="none" />
    </g>

    <!-- travelling data particles -->
    <circle class="pt p1" r="1.8" fill="#67e8f9" />
    <circle class="pt p2" r="1.8" fill="#a78bfa" />
    <circle class="pt p3" r="1.8" fill="#67e8f9" />
    <circle class="pt p4" r="1.8" fill="#a78bfa" />
  </svg>
</template>

<style scoped>
svg {
  display: block;
  width: 100%;
  height: 100%;
}
.layer-a {
  transform-origin: 160px 90px;
  animation: cs-spin 60s linear infinite;
}
.layer-b {
  transform-origin: 160px 90px;
  animation: cs-spin 42s linear infinite reverse;
}
.sweep {
  transform-origin: 160px 90px;
  animation: cs-spin 7s linear infinite;
}
.core-glow {
  transform-origin: 160px 90px;
  animation: cs-pulse 3.2s ease-in-out infinite;
}
.flow {
  stroke-dasharray: 3 9;
  animation: cs-flow 1.8s linear infinite;
}
.f2 { animation-direction: reverse; }
.f3 { animation-duration: 2.4s; }
.f4 { animation-duration: 2.1s; animation-direction: reverse; }
.node {
  animation: cs-blink 3.4s ease-in-out infinite;
}
.n2 { animation-delay: -0.6s; }
.n3 { animation-delay: -1.1s; }
.n4 { animation-delay: -1.7s; }
.n5 { animation-delay: -2.2s; }
.n6 { animation-delay: -2.8s; }
.threat-ring {
  animation: cs-threat 2.4s ease-out infinite;
  transform-box: fill-box;
  transform-origin: center;
}
.t2 { animation-delay: -1.2s; }
.pt {
  animation: cs-travel 4.8s linear infinite;
  offset-rotate: 0deg;
}
.p1 { offset-path: path('M0 90H90'); }
.p2 { offset-path: path('M320 90H230'); animation-delay: -1.4s; }
.p3 { offset-path: path('M0 160L125 150.6'); animation-delay: -2.6s; animation-duration: 5.6s; }
.p4 { offset-path: path('M320 22L195 29.4'); animation-delay: -3.5s; animation-duration: 5.2s; }

@keyframes cs-spin { to { transform: rotate(360deg); } }
@keyframes cs-pulse {
  0%, 100% { opacity: 0.65; transform: scale(0.9); }
  50% { opacity: 1; transform: scale(1.12); }
}
@keyframes cs-flow { to { stroke-dashoffset: -24; } }
@keyframes cs-blink {
  0%, 100% { opacity: 0.45; }
  50% { opacity: 1; }
}
@keyframes cs-threat {
  0% { opacity: 0.9; transform: scale(0.8); }
  100% { opacity: 0; transform: scale(2.6); }
}
@keyframes cs-travel {
  0% { offset-distance: 0%; opacity: 0; }
  12% { opacity: 1; }
  88% { opacity: 1; }
  100% { offset-distance: 100%; opacity: 0; }
}
</style>

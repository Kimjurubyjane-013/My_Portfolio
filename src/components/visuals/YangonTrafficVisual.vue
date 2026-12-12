<script setup lang="ts">
/**
 * YangonTrafficAgent visual: an abstract top-down road grid with signalised
 * intersections, an optimised route, an emergency vehicle and AI agent links.
 * Purely illustrative; it does not represent real-time traffic data.
 */
const xs = [50, 120, 190, 260]
const ys = [40, 90, 140]
const blocks = xs.slice(0, 3).flatMap((x) => ys.slice(0, 2).map((y) => ({ x: x + 7, y: y + 7 })))
const signals = [
  { x: 120, y: 40, d: 0 },
  { x: 190, y: 90, d: -3 },
  { x: 260, y: 90, d: -6 },
  { x: 120, y: 140, d: -2 },
  { x: 50, y: 90, d: -5 },
  { x: 190, y: 40, d: -8 },
]
</script>

<template>
  <svg
    class="viz-svg"
    viewBox="0 0 320 180"
    preserveAspectRatio="xMidYMid slice"
    role="img"
    aria-label="Abstract top-down city road network with intelligent traffic signals and routes"
  >
    <defs>
      <linearGradient id="yt-bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#071433" />
        <stop offset="1" stop-color="#040815" />
      </linearGradient>
    </defs>
    <rect width="320" height="180" fill="url(#yt-bg)" />

    <!-- city blocks -->
    <g fill="#0b1a3a" stroke="#143061" stroke-width="0.6" stroke-opacity="0.6">
      <rect v-for="(b, i) in blocks" :key="i" :x="b.x" :y="b.y" width="56" height="36" rx="3" />
    </g>

    <!-- roads -->
    <g fill="none" stroke-linecap="round">
      <g stroke="#0f2a55" stroke-width="8">
        <path v-for="y in ys" :key="'h' + y" :d="`M0 ${y}H320`" />
        <path v-for="x in xs" :key="'v' + x" :d="`M${x} 0V180`" />
      </g>
      <g stroke="#1f4f94" stroke-width="0.7" stroke-dasharray="4 5" stroke-opacity="0.8">
        <path v-for="y in ys" :key="'hc' + y" :d="`M0 ${y}H320`" />
        <path v-for="x in xs" :key="'vc' + x" :d="`M${x} 0V180`" />
      </g>
    </g>

    <!-- optimised route -->
    <g fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M0 40H120V90H260V140H320" stroke="#22d3ee" stroke-opacity="0.18" stroke-width="6" />
      <path class="route" d="M0 40H120V90H260V140H320" stroke="#22d3ee" stroke-width="1.6" />
      <path class="route r2" d="M190 180V140H50V0" stroke="#fbbf24" stroke-opacity="0.8" stroke-width="1.3" />
    </g>

    <!-- AI agent coordination links -->
    <g fill="none" stroke="#a78bfa" stroke-opacity="0.65" stroke-width="0.9" stroke-dasharray="2 3">
      <path class="link" d="M120 90Q190 62 260 90" />
      <path class="link l2" d="M120 90Q150 132 190 140" />
      <path class="link l3" d="M190 90Q220 118 260 90" />
    </g>

    <!-- pulsing agent intersections -->
    <g fill="none" stroke="#22d3ee" stroke-width="1">
      <circle class="agent" cx="120" cy="90" r="5" />
      <circle class="agent a2" cx="260" cy="90" r="5" />
      <circle class="agent a3" cx="190" cy="140" r="5" />
    </g>
    <g fill="#67e8f9">
      <circle cx="120" cy="90" r="2.2" />
      <circle cx="260" cy="90" r="2.2" />
      <circle cx="190" cy="140" r="2.2" />
    </g>

    <!-- traffic signals -->
    <circle
      v-for="(s, i) in signals"
      :key="i"
      class="signal"
      :cx="s.x + 7"
      :cy="s.y - 7"
      r="2.6"
      :style="{ animationDelay: s.d + 's' }"
    />

    <!-- ambient vehicles -->
    <g>
      <rect class="car c1" x="-3" y="-1.4" width="6" height="2.8" rx="1.2" fill="#38bdf8" />
      <rect class="car c2" x="-3" y="-1.4" width="6" height="2.8" rx="1.2" fill="#60a5fa" />
      <rect class="car c3" x="-3" y="-1.4" width="6" height="2.8" rx="1.2" fill="#38bdf8" />
      <rect class="car c4" x="-3" y="-1.4" width="6" height="2.8" rx="1.2" fill="#93c5fd" />
      <rect class="car c5" x="-3" y="-1.4" width="6" height="2.8" rx="1.2" fill="#67e8f9" />
      <rect class="car c6" x="-3" y="-1.4" width="6" height="2.8" rx="1.2" fill="#67e8f9" />
    </g>

    <!-- emergency vehicle -->
    <g class="car em">
      <circle class="em-ring" r="5" fill="none" stroke="#fb7185" stroke-width="1" />
      <rect x="-3.5" y="-1.8" width="7" height="3.6" rx="1.2" fill="#fb7185" />
    </g>
  </svg>
</template>

<style scoped>
svg {
  display: block;
  width: 100%;
  height: 100%;
}
.route {
  stroke-dasharray: 5 7;
  animation: yt-dash 1.6s linear infinite;
}
.r2 {
  stroke-dasharray: 4 6;
  animation-duration: 1.2s;
}
.link {
  animation: yt-dash 2.4s linear infinite;
}
.l2 { animation-direction: reverse; }
.l3 { animation-duration: 3s; }
.agent {
  transform-box: fill-box;
  transform-origin: center;
  animation: yt-ping 2.6s ease-out infinite;
}
.a2 { animation-delay: -0.9s; }
.a3 { animation-delay: -1.7s; }
.signal {
  fill: #34d399;
  animation: yt-signal 10s ease-in-out infinite;
}
.car {
  offset-rotate: auto;
  animation: yt-drive 8s linear infinite;
}
.c1 { offset-path: path('M0 40H120V90H260V140H320'); animation-duration: 9s; }
.c2 { offset-path: path('M0 40H120V90H260V140H320'); animation-duration: 9s; animation-delay: -3.2s; }
.c3 { offset-path: path('M0 40H120V90H260V140H320'); animation-duration: 9s; animation-delay: -6.1s; }
.c4 { offset-path: path('M320 90H0'); animation-duration: 12s; animation-delay: -2s; }
.c5 { offset-path: path('M120 0V180'); animation-duration: 8s; animation-delay: -4s; }
.c6 { offset-path: path('M320 140H0'); animation-duration: 13s; animation-delay: -7s; }
.em {
  offset-path: path('M190 180V140H50V0');
  animation-duration: 6s;
}
.em-ring {
  transform-box: fill-box;
  transform-origin: center;
  animation: yt-ping 1.2s ease-out infinite;
}

@keyframes yt-dash { to { stroke-dashoffset: -24; } }
@keyframes yt-ping {
  0% { opacity: 0.9; transform: scale(0.7); }
  100% { opacity: 0; transform: scale(2.4); }
}
@keyframes yt-signal {
  0%, 40% { fill: #34d399; }
  46%, 56% { fill: #fbbf24; }
  62%, 94% { fill: #fb7185; }
  100% { fill: #34d399; }
}
@keyframes yt-drive {
  0% { offset-distance: 0%; opacity: 0; }
  6% { opacity: 1; }
  94% { opacity: 1; }
  100% { offset-distance: 100%; opacity: 0; }
}
</style>

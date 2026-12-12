<script setup lang="ts">
/** Air-Flight-Navigation visual: perspective vector grid, flight path with waypoints and a moving aircraft marker. */
</script>

<template>
  <svg
    class="viz-svg"
    viewBox="0 0 320 180"
    preserveAspectRatio="xMidYMid slice"
    role="img"
    aria-label="Flight path over a vector grid with waypoints and an aircraft marker"
  >
    <defs>
      <linearGradient id="fl-bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#06112e" />
        <stop offset="1" stop-color="#050a1c" />
      </linearGradient>
      <linearGradient id="fl-path" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#3b82f6" />
        <stop offset="1" stop-color="#22d3ee" />
      </linearGradient>
    </defs>
    <rect width="320" height="180" fill="url(#fl-bg)" />

    <!-- perspective vector grid -->
    <g stroke="#1e4a8a" stroke-opacity="0.55" stroke-width="0.6" fill="none">
      <path d="M0 112H320M0 128H320M0 150H320M0 180H320" />
      <path d="M160 100L-40 180M160 100L40 180M160 100L100 180M160 100L160 180M160 100L220 180M160 100L280 180M160 100L360 180" />
    </g>

    <!-- compass -->
    <g transform="translate(272 40)">
      <circle r="17" fill="none" stroke="#22d3ee" stroke-opacity="0.45" stroke-width="0.8" />
      <circle r="11" fill="none" stroke="#1e4a8a" stroke-width="0.6" />
      <g class="needle">
        <path d="M0 -14L2.5 0L0 3L-2.5 0Z" fill="#22d3ee" />
        <path d="M0 14L2.5 0L-2.5 0Z" fill="#6d8bff" opacity="0.6" />
      </g>
    </g>

    <!-- vector axes -->
    <g stroke-width="1" stroke-linecap="round" fill="none" opacity="0.8">
      <path d="M24 156L24 124" stroke="#a78bfa" />
      <path d="M24 156L58 156" stroke="#22d3ee" />
      <path d="M24 156L42 142" stroke="#3b82f6" />
    </g>

    <!-- flight path -->
    <path d="M30 140C90 40 200 150 290 40" fill="none" stroke="#22d3ee" stroke-opacity="0.16" stroke-width="7" stroke-linecap="round" />
    <path class="route" d="M30 140C90 40 200 150 290 40" fill="none" stroke="url(#fl-path)" stroke-width="1.8" stroke-linecap="round" />

    <!-- waypoints -->
    <g fill="#67e8f9">
      <circle cx="30" cy="140" r="2.6" />
      <circle cx="149" cy="94" r="2.6" />
      <circle cx="290" cy="40" r="2.6" />
    </g>
    <g fill="none" stroke="#22d3ee" stroke-width="1">
      <circle class="wp" cx="30" cy="140" r="5" />
      <circle class="wp w2" cx="149" cy="94" r="5" />
      <circle class="wp w3" cx="290" cy="40" r="5" />
    </g>

    <!-- aircraft marker -->
    <g class="plane">
      <path d="M0 -6L4.2 5L0 2.6L-4.2 5Z" fill="#ecfeff" />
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
  stroke-dasharray: 6 6;
  animation: fl-dash 1.8s linear infinite;
}
.wp {
  transform-box: fill-box;
  transform-origin: center;
  animation: fl-ping 2.8s ease-out infinite;
}
.w2 { animation-delay: -0.9s; }
.w3 { animation-delay: -1.8s; }
.plane {
  offset-path: path('M30 140C90 40 200 150 290 40');
  offset-rotate: auto 90deg;
  animation: fl-fly 7s ease-in-out infinite;
}
.needle {
  animation: fl-needle 9s ease-in-out infinite;
}

@keyframes fl-dash { to { stroke-dashoffset: -24; } }
@keyframes fl-ping {
  0% { opacity: 0.9; transform: scale(0.7); }
  100% { opacity: 0; transform: scale(2.4); }
}
@keyframes fl-fly {
  0% { offset-distance: 0%; opacity: 0; }
  8% { opacity: 1; }
  92% { opacity: 1; }
  100% { offset-distance: 100%; opacity: 0; }
}
@keyframes fl-needle {
  0%, 100% { transform: rotate(-18deg); }
  50% { transform: rotate(22deg); }
}
</style>

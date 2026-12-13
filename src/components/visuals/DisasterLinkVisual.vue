<template>
  <svg
    viewBox="0 0 800 450"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    class="viz-svg"
    role="img"
    aria-label="DisasterLink_SEA coordination network visual"
  >
    <defs>
      <linearGradient id="dlBg" x1="0" y1="0" x2="800" y2="450" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#080B12" />
        <stop offset="100%" stop-color="#121A2B" />
      </linearGradient>
      <linearGradient id="dlGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#60A5FA" />
        <stop offset="100%" stop-color="#A78BFA" />
      </linearGradient>
    </defs>

    <rect width="800" height="450" fill="url(#dlBg)" />
    <g stroke="#60A5FA" stroke-opacity="0.08" stroke-width="1">
      <path d="M0 90 H800 M0 180 H800 M0 270 H800 M0 360 H800" />
      <path d="M160 0 V450 M320 0 V450 M480 0 V450 M640 0 V450" />
    </g>

    <!-- Coordination Mesh -->
    <g stroke="url(#dlGrad)" stroke-width="2" stroke-dasharray="6 6" class="dl-flow">
      <path d="M210 150 L400 225" />
      <path d="M580 140 L400 225" />
      <path d="M240 315 L400 225" />
      <path d="M565 305 L400 225" />
      <path d="M210 150 L580 140" stroke-opacity="0.35" />
      <path d="M240 315 L565 305" stroke-opacity="0.35" />
    </g>

    <!-- Central Relay Hub -->
    <circle cx="400" cy="225" r="54" fill="#60A5FA" fill-opacity="0.1" class="dl-pulse" />
    <circle cx="400" cy="225" r="24" fill="#182238" stroke="#60A5FA" stroke-width="2.5" />
    <circle cx="400" cy="225" r="8" fill="#A78BFA" />

    <!-- Regional Nodes -->
    <circle cx="210" cy="150" r="14" fill="#121A2B" stroke="#60A5FA" stroke-width="2" />
    <circle cx="580" cy="140" r="14" fill="#121A2B" stroke="#A78BFA" stroke-width="2" />
    <circle cx="240" cy="315" r="14" fill="#121A2B" stroke="#A78BFA" stroke-width="2" />
    <circle cx="565" cy="305" r="14" fill="#121A2B" stroke="#60A5FA" stroke-width="2" />
  </svg>
</template>

<style scoped>
@keyframes dlFlow {
  to { stroke-dashoffset: -24; }
}
@keyframes dlPulse {
  0%, 100% { opacity: 0.45; }
  50% { opacity: 0.95; }
}
.dl-flow {
  animation: dlFlow 2s linear infinite;
}
.dl-pulse {
  animation: dlPulse 2.5s ease-in-out infinite;
}
</style>

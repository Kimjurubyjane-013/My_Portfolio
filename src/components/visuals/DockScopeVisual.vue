<template>
  <svg
    viewBox="0 0 800 450"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    class="viz-svg"
    role="img"
    aria-label="DockScope Docker and Linux monitoring visual"
  >
    <defs>
      <linearGradient id="dsBg" x1="0" y1="0" x2="800" y2="450" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#030715" />
        <stop offset="55%" stop-color="#07132c" />
        <stop offset="100%" stop-color="#0b1029" />
      </linearGradient>
      <linearGradient id="dsAccent" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#22d3ee" />
        <stop offset="55%" stop-color="#3b82f6" />
        <stop offset="100%" stop-color="#a855f7" />
      </linearGradient>
    </defs>

    <rect width="800" height="450" fill="url(#dsBg)" />
    <circle cx="400" cy="225" r="185" fill="#06b6d4" fill-opacity="0.09" />
    <circle cx="615" cy="145" r="130" fill="#3b82f6" fill-opacity="0.08" />

    <!-- Subtle grid -->
    <g stroke="#22d3ee" stroke-opacity="0.07" stroke-width="1">
      <path d="M0 90 H800 M0 180 H800 M0 270 H800 M0 360 H800" />
      <path d="M160 0 V450 M320 0 V450 M480 0 V450 M640 0 V450" />
    </g>

    <!-- Main Host & Container Dashboard Frame -->
    <rect x="86" y="74" width="628" height="302" rx="18" fill="#071026" fill-opacity="0.92" stroke="#22d3ee" stroke-opacity="0.34" stroke-width="1.5" />
    <rect x="86" y="74" width="628" height="38" rx="18" fill="#0d1b3d" />
    <circle cx="114" cy="93" r="4.5" fill="#22d3ee" />
    <circle cx="130" cy="93" r="4.5" fill="#3b82f6" />
    <circle cx="146" cy="93" r="4.5" fill="#a855f7" />
    <rect x="174" y="88" width="136" height="10" rx="5" fill="#38bdf8" fill-opacity="0.35" />
    <rect x="598" y="85" width="94" height="16" rx="8" fill="#06b6d4" fill-opacity="0.16" stroke="#22d3ee" stroke-opacity="0.45" />

    <!-- Left: Container Stack Nodes -->
    <g>
      <rect x="114" y="134" width="176" height="58" rx="12" fill="#0b1736" stroke="#22d3ee" stroke-opacity="0.4" />
      <rect x="130" y="149" width="28" height="28" rx="7" fill="#06b6d4" fill-opacity="0.18" stroke="#22d3ee" stroke-opacity="0.6" />
      <rect x="170" y="151" width="92" height="8" rx="4" fill="#e2e8f0" fill-opacity="0.7" />
      <rect x="170" y="166" width="64" height="6" rx="3" fill="#22d3ee" fill-opacity="0.5" />

      <rect x="114" y="206" width="176" height="58" rx="12" fill="#0b1736" stroke="#3b82f6" stroke-opacity="0.4" />
      <rect x="130" y="221" width="28" height="28" rx="7" fill="#3b82f6" fill-opacity="0.18" stroke="#60a5fa" stroke-opacity="0.6" />
      <rect x="170" y="223" width="84" height="8" rx="4" fill="#e2e8f0" fill-opacity="0.7" />
      <rect x="170" y="238" width="76" height="6" rx="3" fill="#60a5fa" fill-opacity="0.5" />

      <rect x="114" y="278" width="176" height="58" rx="12" fill="#0b1736" stroke="#a855f7" stroke-opacity="0.38" />
      <rect x="130" y="293" width="28" height="28" rx="7" fill="#a855f7" fill-opacity="0.18" stroke="#c084fc" stroke-opacity="0.6" />
      <rect x="170" y="295" width="98" height="8" rx="4" fill="#e2e8f0" fill-opacity="0.7" />
      <rect x="170" y="310" width="58" height="6" rx="3" fill="#c084fc" fill-opacity="0.5" />
    </g>

    <!-- Animated telemetry links -->
    <path d="M290 163 H360" stroke="#22d3ee" stroke-width="2" stroke-dasharray="6 6" class="ds-flow" />
    <path d="M290 235 H360" stroke="#3b82f6" stroke-width="2" stroke-dasharray="6 6" class="ds-flow" />
    <path d="M290 307 H360" stroke="#a855f7" stroke-width="2" stroke-dasharray="6 6" class="ds-flow" />

    <!-- Right: Host Telemetry & Security Panel -->
    <rect x="360" y="134" width="326" height="202" rx="14" fill="#0b1736" stroke="#38bdf8" stroke-opacity="0.28" />
    <rect x="382" y="154" width="110" height="9" rx="4.5" fill="#94a3b8" fill-opacity="0.6" />
    <circle cx="654" cy="158" r="6" fill="#22d3ee" class="ds-pulse" />

    <!-- Metric bars -->
    <rect x="382" y="182" width="282" height="12" rx="6" fill="#13244f" />
    <rect x="382" y="182" width="194" height="12" rx="6" fill="url(#dsAccent)" />

    <rect x="382" y="210" width="282" height="12" rx="6" fill="#13244f" />
    <rect x="382" y="210" width="148" height="12" rx="6" fill="#38bdf8" fill-opacity="0.85" />

    <rect x="382" y="238" width="282" height="12" rx="6" fill="#13244f" />
    <rect x="382" y="238" width="228" height="12" rx="6" fill="#a855f7" fill-opacity="0.8" />

    <!-- Bottom status pills -->
    <rect x="382" y="274" width="86" height="42" rx="10" fill="#0f2046" stroke="#22d3ee" stroke-opacity="0.3" />
    <rect x="396" y="286" width="58" height="6" rx="3" fill="#22d3ee" fill-opacity="0.65" />
    <rect x="396" y="298" width="40" height="5" rx="2.5" fill="#cbd5e1" fill-opacity="0.5" />

    <rect x="480" y="274" width="86" height="42" rx="10" fill="#0f2046" stroke="#3b82f6" stroke-opacity="0.3" />
    <rect x="494" y="286" width="58" height="6" rx="3" fill="#60a5fa" fill-opacity="0.65" />
    <rect x="494" y="298" width="46" height="5" rx="2.5" fill="#cbd5e1" fill-opacity="0.5" />

    <rect x="578" y="274" width="86" height="42" rx="10" fill="#0f2046" stroke="#a855f7" stroke-opacity="0.3" />
    <rect x="592" y="286" width="58" height="6" rx="3" fill="#c084fc" fill-opacity="0.65" />
    <rect x="592" y="298" width="36" height="5" rx="2.5" fill="#cbd5e1" fill-opacity="0.5" />
  </svg>
</template>

<style scoped>
@keyframes dsFlow {
  to {
    stroke-dashoffset: -24;
  }
}

@keyframes dsPulse {
  0%,
  100% {
    opacity: 0.45;
  }
  50% {
    opacity: 1;
  }
}

.ds-flow {
  animation: dsFlow 1.8s linear infinite;
}

.ds-pulse {
  animation: dsPulse 2.4s ease-in-out infinite;
}
</style>

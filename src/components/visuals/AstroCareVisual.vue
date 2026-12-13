<template>
  <svg
    viewBox="0 0 800 450"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    class="viz-svg"
    role="img"
    aria-label="AstroCareAI space health telemetry visual"
  >
    <defs>
      <linearGradient id="acBg" x1="0" y1="0" x2="800" y2="450" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#080B12" />
        <stop offset="100%" stop-color="#121A2B" />
      </linearGradient>
      <linearGradient id="acGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#60A5FA" />
        <stop offset="100%" stop-color="#A78BFA" />
      </linearGradient>
    </defs>

    <rect width="800" height="450" fill="url(#acBg)" />
    <circle cx="400" cy="225" r="175" fill="#60A5FA" fill-opacity="0.08" />

    <!-- Subtle starfield -->
    <g fill="#F1F5F9" fill-opacity="0.45">
      <circle cx="110" cy="90" r="1.5" />
      <circle cx="670" cy="105" r="2" />
      <circle cx="155" cy="340" r="1.5" />
      <circle cx="690" cy="330" r="1.5" />
      <circle cx="240" cy="66" r="1.2" />
      <circle cx="560" cy="380" r="1.2" />
    </g>

    <!-- Orbital ring -->
    <ellipse cx="400" cy="225" rx="230" ry="96" stroke="url(#acGrad)" stroke-opacity="0.28" stroke-dasharray="6 8" stroke-width="1.5" class="ac-orbit" />

    <!-- Central Telemetry Panel -->
    <rect x="172" y="104" width="456" height="242" rx="20" fill="#0D1220" fill-opacity="0.92" stroke="#60A5FA" stroke-opacity="0.35" stroke-width="1.5" />
    <circle cx="212" cy="138" r="7" fill="#60A5FA" />
    <rect x="230" y="133" width="136" height="10" rx="5" fill="#F1F5F9" fill-opacity="0.8" />
    <rect x="520" y="131" width="76" height="14" rx="7" fill="#A78BFA" fill-opacity="0.2" stroke="#A78BFA" stroke-opacity="0.45" />

    <!-- Bio-telemetry wave -->
    <path
      d="M206 232 H286 L312 184 L344 268 L378 168 L412 252 L440 210 L468 232 H594"
      stroke="url(#acGrad)"
      stroke-width="3"
      stroke-linecap="round"
      stroke-linejoin="round"
      stroke-dasharray="10 6"
      class="ac-wave"
    />

    <!-- Bottom metric chips -->
    <rect x="206" y="286" width="118" height="36" rx="10" fill="#182238" stroke="#60A5FA" stroke-opacity="0.3" />
    <rect x="222" y="300" width="72" height="8" rx="4" fill="#60A5FA" fill-opacity="0.7" />
    <rect x="341" y="286" width="118" height="36" rx="10" fill="#182238" stroke="#A78BFA" stroke-opacity="0.3" />
    <rect x="357" y="300" width="78" height="8" rx="4" fill="#A78BFA" fill-opacity="0.7" />
    <rect x="476" y="286" width="118" height="36" rx="10" fill="#182238" stroke="#60A5FA" stroke-opacity="0.3" />
    <rect x="492" y="300" width="64" height="8" rx="4" fill="#94A3B8" fill-opacity="0.7" />
  </svg>
</template>

<style scoped>
@keyframes acWave {
  to { stroke-dashoffset: -32; }
}
.ac-wave {
  animation: acWave 2.2s linear infinite;
}
</style>

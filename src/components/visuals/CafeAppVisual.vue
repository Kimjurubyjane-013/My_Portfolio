<template>
  <svg
    viewBox="0 0 800 450"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    class="viz-svg"
    role="img"
    aria-label="cafe-app collaborative web application visual"
  >
    <defs>
      <linearGradient id="caBg" x1="0" y1="0" x2="800" y2="450" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#080B12" />
        <stop offset="100%" stop-color="#121A2B" />
      </linearGradient>
      <linearGradient id="caGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#60A5FA" />
        <stop offset="100%" stop-color="#A78BFA" />
      </linearGradient>
    </defs>

    <rect width="800" height="450" fill="url(#caBg)" />
    <circle cx="250" cy="225" r="165" fill="#60A5FA" fill-opacity="0.08" />
    <circle cx="555" cy="225" r="155" fill="#A78BFA" fill-opacity="0.07" />

    <!-- Left: Stylized Cup Icon -->
    <rect x="118" y="102" width="234" height="246" rx="20" fill="#0D1220" stroke="#60A5FA" stroke-opacity="0.32" stroke-width="1.5" />
    <path d="M196 164 C196 146 212 146 212 128" stroke="#60A5FA" stroke-width="2.5" stroke-linecap="round" class="ca-steam" />
    <path d="M235 164 C235 144 251 144 251 124" stroke="#A78BFA" stroke-width="2.5" stroke-linecap="round" class="ca-steam" />
    <path d="M274 164 C274 146 290 146 290 128" stroke="#60A5FA" stroke-width="2.5" stroke-linecap="round" class="ca-steam" />
    <path d="M174 184 H296 V246 C296 276 270 296 235 296 C200 296 174 276 174 246 V184 Z" fill="#182238" stroke="url(#caGrad)" stroke-width="2.2" />
    <path d="M296 198 H314 C326 198 334 208 334 220 C334 232 326 242 314 242 H296" stroke="#60A5FA" stroke-width="2.2" />
    <rect x="166" y="308" width="138" height="8" rx="4" fill="#60A5FA" fill-opacity="0.45" />

    <!-- Right: Order & Menu Cards -->
    <rect x="382" y="102" width="300" height="246" rx="20" fill="#0D1220" stroke="#A78BFA" stroke-opacity="0.3" stroke-width="1.5" />
    <rect x="408" y="130" width="248" height="54" rx="12" fill="#182238" stroke="#60A5FA" stroke-opacity="0.3" />
    <circle cx="436" cy="157" r="10" fill="#60A5FA" fill-opacity="0.25" stroke="#60A5FA" />
    <rect x="460" y="148" width="110" height="8" rx="4" fill="#F1F5F9" fill-opacity="0.82" />
    <rect x="460" y="162" width="76" height="6" rx="3" fill="#94A3B8" fill-opacity="0.55" />

    <rect x="408" y="198" width="248" height="54" rx="12" fill="#182238" stroke="#A78BFA" stroke-opacity="0.3" />
    <circle cx="436" cy="225" r="10" fill="#A78BFA" fill-opacity="0.25" stroke="#A78BFA" />
    <rect x="460" y="216" width="128" height="8" rx="4" fill="#F1F5F9" fill-opacity="0.82" />
    <rect x="460" y="230" width="64" height="6" rx="3" fill="#94A3B8" fill-opacity="0.55" />

    <rect x="408" y="266" width="248" height="54" rx="12" fill="#182238" stroke="#60A5FA" stroke-opacity="0.25" />
    <rect x="428" y="286" width="144" height="12" rx="6" fill="url(#caGrad)" fill-opacity="0.7" />
  </svg>
</template>

<style scoped>
@keyframes caSteam {
  0%, 100% { opacity: 0.4; transform: translateY(0); }
  50% { opacity: 0.95; transform: translateY(-4px); }
}
.ca-steam {
  animation: caSteam 2.6s ease-in-out infinite;
}
</style>

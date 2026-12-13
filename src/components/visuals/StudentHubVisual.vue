<template>
  <svg
    viewBox="0 0 800 450"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    class="viz-svg"
    role="img"
    aria-label="StudentHub interactive digital bulletin board visual"
  >
    <defs>
      <linearGradient id="shBg" x1="0" y1="0" x2="800" y2="450" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#080B12" />
        <stop offset="100%" stop-color="#121A2B" />
      </linearGradient>
      <linearGradient id="shAccent" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#60A5FA" />
        <stop offset="100%" stop-color="#A78BFA" />
      </linearGradient>
    </defs>

    <rect width="800" height="450" fill="url(#shBg)" />
    <circle cx="230" cy="225" r="180" fill="#60A5FA" fill-opacity="0.08" />
    <circle cx="580" cy="225" r="160" fill="#A78BFA" fill-opacity="0.07" />

    <!-- Bulletin Board Frame -->
    <rect x="88" y="68" width="624" height="314" rx="18" fill="#0D1220" stroke="#60A5FA" stroke-opacity="0.32" stroke-width="1.5" />
    <rect x="88" y="68" width="624" height="38" rx="18" fill="#182238" />
    <circle cx="116" cy="87" r="4.5" fill="#60A5FA" />
    <circle cx="132" cy="87" r="4.5" fill="#A78BFA" />
    <rect x="156" y="82" width="142" height="10" rx="5" fill="#94A3B8" fill-opacity="0.45" />
    <rect x="596" y="79" width="94" height="16" rx="8" fill="#60A5FA" fill-opacity="0.16" stroke="#60A5FA" stroke-opacity="0.4" />

    <!-- Notice Card 1 -->
    <rect x="116" y="130" width="176" height="106" rx="12" fill="#121A2B" stroke="#60A5FA" stroke-opacity="0.4" />
    <circle cx="272" cy="148" r="5" fill="#60A5FA" class="sh-pulse" />
    <rect x="134" y="146" width="96" height="9" rx="4.5" fill="#F1F5F9" fill-opacity="0.82" />
    <rect x="134" y="168" width="136" height="6" rx="3" fill="#94A3B8" fill-opacity="0.5" />
    <rect x="134" y="182" width="118" height="6" rx="3" fill="#94A3B8" fill-opacity="0.4" />
    <rect x="134" y="204" width="64" height="14" rx="7" fill="#60A5FA" fill-opacity="0.2" />

    <!-- Notice Card 2 -->
    <rect x="312" y="130" width="176" height="106" rx="12" fill="#121A2B" stroke="#A78BFA" stroke-opacity="0.4" />
    <circle cx="468" cy="148" r="5" fill="#A78BFA" class="sh-pulse" />
    <rect x="330" y="146" width="108" height="9" rx="4.5" fill="#F1F5F9" fill-opacity="0.82" />
    <rect x="330" y="168" width="132" height="6" rx="3" fill="#94A3B8" fill-opacity="0.5" />
    <rect x="330" y="182" width="104" height="6" rx="3" fill="#94A3B8" fill-opacity="0.4" />
    <rect x="330" y="204" width="76" height="14" rx="7" fill="#A78BFA" fill-opacity="0.2" />

    <!-- Notice Card 3 -->
    <rect x="508" y="130" width="176" height="106" rx="12" fill="#121A2B" stroke="#60A5FA" stroke-opacity="0.32" />
    <rect x="526" y="146" width="88" height="9" rx="4.5" fill="#F1F5F9" fill-opacity="0.82" />
    <rect x="526" y="168" width="140" height="6" rx="3" fill="#94A3B8" fill-opacity="0.5" />
    <rect x="526" y="182" width="112" height="6" rx="3" fill="#94A3B8" fill-opacity="0.4" />
    <rect x="526" y="204" width="58" height="14" rx="7" fill="#60A5FA" fill-opacity="0.2" />

    <!-- Campus Feed Bar -->
    <rect x="116" y="254" width="568" height="102" rx="12" fill="#121A2B" stroke="#60A5FA" stroke-opacity="0.25" />
    <rect x="138" y="274" width="14" height="14" rx="4" fill="url(#shAccent)" />
    <rect x="166" y="276" width="240" height="10" rx="5" fill="#F1F5F9" fill-opacity="0.72" />
    <rect x="138" y="302" width="490" height="8" rx="4" fill="#94A3B8" fill-opacity="0.35" />
    <rect x="138" y="322" width="380" height="8" rx="4" fill="#60A5FA" fill-opacity="0.35" />
  </svg>
</template>

<style scoped>
@keyframes shPulse {
  0%, 100% { opacity: 0.45; }
  50% { opacity: 1; }
}
.sh-pulse {
  animation: shPulse 2.4s ease-in-out infinite;
}
</style>

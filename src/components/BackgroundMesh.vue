<script setup lang="ts">
// Midnight Graphite background canvas with subtle electric-blue engineering grid
</script>

<template>
  <div class="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
    <!-- Base dark / light canvas -->
    <div
      class="absolute inset-0 bg-gradient-to-b from-slate-50 via-slate-100/70 to-indigo-50/40 dark:from-[#080B12] dark:via-[#0D1220] dark:to-[#080B12] transition-colors duration-500"
    />

    <!-- Subtle engineering grid overlay -->
    <div
      class="absolute inset-0 opacity-[0.045] dark:opacity-[0.07]"
      style="
        background-image:
          linear-gradient(to right, rgba(96, 165, 250, 0.3) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(96, 165, 250, 0.3) 1px, transparent 1px);
        background-size: 56px 56px;
        mask-image: radial-gradient(ellipse 80% 70% at 50% 25%, black 35%, transparent 100%);
        -webkit-mask-image: radial-gradient(ellipse 80% 70% at 50% 25%, black 35%, transparent 100%);
      "
    />

    <!-- Restrained electric blue & soft violet ambient glow -->
    <div
      class="animate-pulse-glow absolute -top-36 -left-24 h-[26rem] w-[26rem] rounded-full bg-blue-400/15 dark:bg-[#60A5FA]/10 blur-[130px]"
    />
    <div
      class="animate-float-slow absolute top-1/3 -right-28 h-[28rem] w-[28rem] rounded-full bg-violet-400/12 dark:bg-[#A78BFA]/8 blur-[140px]"
    />
  </div>
</template>

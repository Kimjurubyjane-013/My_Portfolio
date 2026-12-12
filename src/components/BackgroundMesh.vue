<script setup lang="ts">
// Restrained deep-charcoal background canvas with subtle emerald engineering grid
</script>

<template>
  <div class="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
    <!-- Base dark / light canvas -->
    <div
      class="absolute inset-0 bg-gradient-to-b from-[#f5f8f6] via-[#eff5f1] to-[#e9f1ec] dark:from-[#080B09] dark:via-[#0b110d] dark:to-[#070a08] transition-colors duration-500"
    />

    <!-- Subtle engineering grid overlay -->
    <div
      class="absolute inset-0 opacity-[0.045] dark:opacity-[0.07]"
      style="
        background-image:
          linear-gradient(to right, rgba(0, 208, 132, 0.32) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(0, 208, 132, 0.32) 1px, transparent 1px);
        background-size: 56px 56px;
        mask-image: radial-gradient(ellipse 80% 70% at 50% 25%, black 35%, transparent 100%);
        -webkit-mask-image: radial-gradient(ellipse 80% 70% at 50% 25%, black 35%, transparent 100%);
      "
    />

    <!-- Restrained emerald ambient glow -->
    <div
      class="animate-pulse-glow absolute -top-36 -left-24 h-[26rem] w-[26rem] rounded-full bg-emerald-400/15 dark:bg-[#00D084]/10 blur-[130px]"
    />
    <div
      class="animate-float-slow absolute top-1/3 -right-28 h-[28rem] w-[28rem] rounded-full bg-teal-400/12 dark:bg-[#39E6A1]/8 blur-[140px]"
    />
  </div>
</template>

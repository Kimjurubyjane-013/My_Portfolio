<script setup lang="ts">
defineProps<{
  size?: 'sm' | 'md' | 'lg'
}>()
</script>

<template>
  <span
    class="relative inline-flex items-center justify-center bg-gradient-to-br from-[#A78BFA] via-[#E9D5FF] to-[#93C5FD] p-[1.5px] select-none shadow-sm shadow-indigo-950/15"
    :class="
      size === 'lg'
        ? 'h-20 w-24 rounded-3xl'
        : size === 'sm'
          ? 'h-8 w-11 rounded-xl'
          : 'h-9 w-12 rounded-xl'
    "
  >
    <span
      class="relative flex h-full w-full items-center justify-center bg-[#FAF8FF] dark:bg-[#101827] font-display font-bold uppercase"
      :class="
        size === 'lg'
          ? 'rounded-[22px] text-lg tracking-[0.14em]'
          : size === 'sm'
            ? 'rounded-[10px] text-[9.5px] tracking-[0.1em]'
            : 'rounded-[10.5px] text-[10.5px] tracking-[0.12em]'
      "
    >
      <span class="gradient-text">JHPH</span>
    </span>
  </span>
</template>

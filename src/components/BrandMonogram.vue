<script setup lang="ts">
defineProps<{
  size?: 'sm' | 'md' | 'lg'
}>()
</script>

<template>
  <span
    class="relative inline-flex items-center justify-center rounded-2xl bg-gradient-to-br from-[#A78BFA] via-[#C4A1FF] to-[#E0B7FF] p-[1.5px] shadow-sm shadow-purple-500/20 select-none"
    :class="
      size === 'lg'
        ? 'h-20 w-20 rounded-3xl'
        : size === 'sm'
          ? 'h-8 w-8 rounded-xl'
          : 'h-10 w-10 rounded-xl'
    "
  >
    <span
      class="relative flex h-full w-full items-center justify-center bg-[#FBF8FF] dark:bg-[#171126] font-display font-bold tracking-tight"
      :class="
        size === 'lg'
          ? 'rounded-[22px] text-lg'
          : size === 'sm'
            ? 'rounded-[10px] text-[9.5px]'
            : 'rounded-[10.5px] text-[10.5px]'
      "
    >
      <span class="gradient-text">JHPH</span>
      <span
        v-if="size === 'lg'"
        class="absolute top-2.5 right-2.5 h-1.5 w-1.5 rounded-full bg-[#E0B7FF]"
        aria-hidden="true"
      />
    </span>
  </span>
</template>

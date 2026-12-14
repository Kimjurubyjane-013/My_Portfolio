<script setup lang="ts">
import { BarChart3, Bot, BrainCircuit, Cpu, LineChart, Network } from 'lucide-vue-next'

defineProps<{
  name: string
}>()
</script>

<template>
  <!-- Python -->
  <svg v-if="name === 'Python'" viewBox="0 0 24 24" class="h-5 w-5" role="img" :aria-label="`${name} logo`">
    <path fill="#3776AB" d="M11.9 2C7.4 2 7.7 3.9 7.7 3.9l.01 2h4.25v.6H6.1S3 6.2 3 10.6s2.7 4.2 2.7 4.2h1.6v-2s-.1-2.7 2.6-2.7h4.5s2.5.04 2.5-2.4V4.5S17.3 2 11.9 2zm-2.4 1.5a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z"/>
    <path fill="#FFD43B" d="M12.1 22c4.5 0 4.2-1.9 4.2-1.9l-.01-2h-4.25v-.6h5.86s3.1.3 3.1-4.1-2.7-4.2-2.7-4.2h-1.6v2s.1 2.7-2.6 2.7H9.6s-2.5-.04-2.5 2.4v3.2S6.7 22 12.1 22zm2.4-1.5a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z"/>
  </svg>

  <!-- Java -->
  <svg v-else-if="name === 'Java'" viewBox="0 0 24 24" class="h-5 w-5" role="img" :aria-label="`${name} logo`">
    <path fill="#EA2D2E" d="M12.6 3.2c1.4 1.5-1.3 3-1.3 3s1.2.8.2 2.4c-1.1-1.3-.3-2.6.8-3.8.7-.8.3-1.6.3-1.6zm2.5 1.8c1.1 1.2-1.6 2.5-1.6 2.5s1.1.8-.1 2.1c-.9-1.1.1-2.1 1-3 .7-.7.7-1.6.7-1.6z"/>
    <path fill="#007396" d="M8.9 17.5s-1 .6.7.8c2 .2 3 .2 5.3-.2 0 0 .6.4 1.4.7-5 2.1-11.3-.1-7.4-1.3zm-.6-2.4s-1.1.8.6 1c2.2.2 3.9.2 6.8-.3 0 0 .4.4 1 .6-6 1.8-12.7.1-8.4-1.3zm10.1 4.8s.7.6-.8 1c-2.8.8-11.7 1.1-14.2 0-.9-.4.8-.9 1.3-1 .5-.1.8-.1.8-.1-.9-.7-6 1.3-2.6 1.9 9.4 1.5 17.1-.7 15.5-1.8zm-1.1-7.7c.9-.6 2.3.1 1.7 1.4-.4 1-1.9 1.7-2.9 2.1.4-.6.9-1.4.9-2.2 0-.6-.3-1 .3-1.3z"/>
  </svg>

  <!-- JavaScript -->
  <svg v-else-if="name === 'JavaScript'" viewBox="0 0 24 24" class="h-5 w-5" role="img" :aria-label="`${name} logo`">
    <rect width="20" height="20" x="2" y="2" rx="3" fill="#F7DF1E"/>
    <path fill="#111827" d="M13.3 17.6c.4.7.9 1.2 1.9 1.2.8 0 1.3-.4 1.3-1 0-.7-.5-.9-1.4-1.3l-.5-.2c-1.4-.6-2.3-1.3-2.3-2.9 0-1.4 1.1-2.5 2.8-2.5 1.2 0 2.1.4 2.7 1.5l-1.5.9c-.3-.6-.7-.8-1.2-.8-.5 0-.9.3-.9.8 0 .5.3.8 1.1 1.1l.5.2c1.6.7 2.5 1.4 2.5 3 0 1.7-1.4 2.7-3.2 2.7-1.8 0-2.9-.8-3.5-1.9l1.7-.8zm-6.1.1c.3.5.6.9 1.2.9.6 0 1-.2 1-1.1V11h1.9v6.6c0 2-1.2 2.9-2.9 2.9-1.5 0-2.4-.8-2.9-1.7l1.7-1.1z"/>
  </svg>

  <!-- TypeScript -->
  <svg v-else-if="name === 'TypeScript'" viewBox="0 0 24 24" class="h-5 w-5" role="img" :aria-label="`${name} logo`">
    <rect width="20" height="20" x="2" y="2" rx="3" fill="#3178C6"/>
    <path fill="#FFFFFF" d="M10.7 12.6H8.5v7H6.7v-7H4.5V11h6.2v1.6zm6.5 3.1c-.4-.3-.9-.5-1.6-.8-.6-.2-.9-.4-.9-.8 0-.3.3-.6.8-.6.5 0 .9.2 1.2.6l1.3-.9c-.5-.8-1.4-1.3-2.5-1.3-1.5 0-2.6.9-2.6 2.3 0 1.2.7 1.8 2.1 2.4.7.3 1 .5 1 .9 0 .4-.4.7-1 .7-.7 0-1.2-.3-1.6-.9l-1.4.9c.6 1 1.6 1.6 3 1.6 1.7 0 2.8-.9 2.8-2.3 0-1-.4-1.6-1.2-2.4z"/>
  </svg>

  <!-- Vue.js -->
  <svg v-else-if="name === 'Vue.js'" viewBox="0 0 24 24" class="h-5 w-5" role="img" :aria-label="`${name} logo`">
    <path fill="#41B883" d="M2 4h4l6 10.4L18 4h4L12 21.3 2 4z"/>
    <path fill="#35495E" d="M6 4h3.7L12 8l2.3-4H18l-6 10.4L6 4z"/>
  </svg>

  <!-- React -->
  <svg v-else-if="name === 'React'" viewBox="0 0 24 24" class="h-5 w-5" role="img" :aria-label="`${name} logo`">
    <circle cx="12" cy="12" r="2.1" fill="#61DAFB"/>
    <g fill="none" stroke="#61DAFB" stroke-width="1.3">
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8"/>
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)"/>
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)"/>
    </g>
  </svg>

  <!-- Node.js -->
  <svg v-else-if="name === 'Node.js'" viewBox="0 0 24 24" class="h-5 w-5" role="img" :aria-label="`${name} logo`">
    <path fill="#5FA04E" d="M12 2 3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2zm3.4 13.7c-.8.5-1.8.7-3.4.7-2.6 0-4.2-1.2-4.2-3.4h2c0 1.1.8 1.7 2.2 1.7 1.3 0 2-.4 2-1.1 0-.7-.5-.9-2.2-1.2-2.2-.4-3.7-1-3.7-2.9 0-1.7 1.4-2.9 3.7-2.9 2.4 0 3.9 1.1 4 3.1h-2c-.1-.9-.8-1.4-2-1.4-1.1 0-1.7.4-1.7 1 0 .7.5.9 2.2 1.2 2.2.4 3.7 1 3.7 2.9 0 1.2-.6 2.1-1.6 2.6z"/>
  </svg>

  <!-- FastAPI -->
  <svg v-else-if="name === 'FastAPI'" viewBox="0 0 24 24" class="h-5 w-5" role="img" :aria-label="`${name} logo`">
    <circle cx="12" cy="12" r="10" fill="#009688"/>
    <path fill="#FFFFFF" d="M13.2 5.5 7.5 13h4.2l-.9 5.5 5.7-7.5h-4.2l.9-5.5z"/>
  </svg>

  <!-- Laravel -->
  <svg v-else-if="name === 'Laravel'" viewBox="0 0 24 24" class="h-5 w-5" role="img" :aria-label="`${name} logo`">
    <path fill="none" stroke="#FF2D20" stroke-width="1.5" stroke-linejoin="round" d="m4 7 4-2.2L12 7v5l4-2.2 4 2.2v4.5L16 19l-4-2.3L8 19l-4-2.3V7zm4-2.2V14l4 2.7m4-6.9V19M4 7l4 2.3L12 7"/>
  </svg>

  <!-- MySQL -->
  <svg v-else-if="name === 'MySQL'" viewBox="0 0 24 24" class="h-5 w-5" role="img" :aria-label="`${name} logo`">
    <path fill="#4479A1" d="M4 17c2.8-5.5 7.6-9.4 13.8-10.3-.9 1.3-1.4 2.5-1.6 3.7 1.4.4 2.5 1.3 3.3 2.7-1.4-.3-2.5-.1-3.3.5-.2 1.6-.9 3.1-2.1 4.4h-2c1.1-1.4 1.6-2.9 1.6-4.5-2.6.1-5.1 1.4-7.2 3.5H4z"/>
    <circle cx="15.5" cy="9.2" r="0.9" fill="#F29111"/>
  </svg>

  <!-- MongoDB -->
  <svg v-else-if="name === 'MongoDB'" viewBox="0 0 24 24" class="h-5 w-5" role="img" :aria-label="`${name} logo`">
    <path fill="#47A248" d="M12 2.5s4.8 4.4 4.8 10.1c0 3.7-2.2 6.6-4.2 7.8l-.6 1.6-.6-1.6c-2-1.2-4.2-4.1-4.2-7.8C7.2 6.9 12 2.5 12 2.5z"/>
    <path fill="#A5D6A7" d="M12 4.4v14.8c1.6-1.1 3.3-3.5 3.3-6.6 0-4.1-3.3-8.2-3.3-8.2z" opacity="0.5"/>
  </svg>

  <!-- PostgreSQL -->
  <svg v-else-if="name === 'PostgreSQL'" viewBox="0 0 24 24" class="h-5 w-5" role="img" :aria-label="`${name} logo`">
    <path fill="#336791" d="M12 3C8.2 3 5.5 5.6 5.5 9.3c0 3.2 2 5.7 4.7 6.3v3.9c0 1 .8 1.5 1.8 1.5s1.8-.5 1.8-1.5v-3.9c2.7-.6 4.7-3.1 4.7-6.3C18.5 5.6 15.8 3 12 3zm-2.3 5.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm4.6 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>
  </svg>

  <!-- SQLite -->
  <svg v-else-if="name === 'SQLite'" viewBox="0 0 24 24" class="h-5 w-5" role="img" :aria-label="`${name} logo`">
    <ellipse cx="12" cy="6.5" rx="7" ry="2.8" fill="#0F80CC"/>
    <path fill="#003B57" d="M5 6.5v10.5c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8V6.5c0 1.6-3.1 2.8-7 2.8S5 8.1 5 6.5z"/>
  </svg>

  <!-- Docker -->
  <svg v-else-if="name === 'Docker'" viewBox="0 0 24 24" class="h-5 w-5" role="img" :aria-label="`${name} logo`">
    <path fill="#2496ED" d="M13 6h2.2v2H13V6zm-3 0h2.2v2H10V6zm0 2.6h2.2v2H10v-2zm-3 0h2.2v2H7v-2zm6 0h2.2v2H13v-2zm7.8 2.1c-.4-.3-1.4-.4-2.1-.2-.2-.9-.8-1.6-1.4-2-.4.5-.6 1.5-.3 2.3H3.2c-.3 3.4 1.7 6.5 6.2 6.5 4.9 0 8.7-2.3 10.3-5.8.7 0 1.6-.2 2-.9-.3-.1-.6-.1-.9.1z"/>
  </svg>

  <!-- AWS -->
  <svg v-else-if="name === 'AWS (Cloud Foundations)'" viewBox="0 0 24 24" class="h-5 w-5" role="img" :aria-label="`${name} logo`">
    <text x="12" y="12.5" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="800" font-size="8" fill="currentColor">AWS</text>
    <path fill="none" stroke="#FF9900" stroke-width="1.8" stroke-linecap="round" d="M5 16.2c4.5 2.4 9.5 2.4 14 0"/>
    <path fill="#FF9900" d="m18.5 14.5 2.2 1.1-1.3 2.1-.9-3.2z"/>
  </svg>

  <!-- GitHub Actions -->
  <svg v-else-if="name === 'GitHub Actions'" viewBox="0 0 24 24" class="h-5 w-5" role="img" :aria-label="`${name} logo`">
    <circle cx="7" cy="7" r="2.5" fill="#2088FF"/>
    <circle cx="17" cy="7" r="2.5" fill="#79B8FF"/>
    <circle cx="12" cy="17" r="2.5" fill="#2088FF"/>
    <path fill="none" stroke="#2088FF" stroke-width="1.6" d="M7 9.5v2.3c0 1.4 1.1 2.5 2.5 2.5h2.5m5-4.8v2.3c0 1.4-1.1 2.5-2.5 2.5H12"/>
  </svg>

  <!-- Linux -->
  <svg v-else-if="name === 'Linux'" viewBox="0 0 24 24" class="h-5 w-5" role="img" :aria-label="`${name} logo`">
    <path fill="#1E293B" d="M12 3c-2.6 0-4.2 2-4.2 4.7 0 1.3.4 2.4.9 3.3-1.6 1.5-2.5 3.6-2.5 5.8 0 1.5.7 2.4 2.2 2.4h7.2c1.5 0 2.2-.9 2.2-2.4 0-2.2-.9-4.3-2.5-5.8.5-.9.9-2 .9-3.3C16.2 5 14.6 3 12 3z"/>
    <ellipse cx="12" cy="14.5" rx="3.4" ry="4" fill="#F8FAFC"/>
    <path fill="#FCC624" d="M10.5 9.2h3L12 11l-1.5-1.8zm-3.2 9.5h3.2v1.6H7.3v-1.6zm6.2 0h3.2v1.6h-3.2v-1.6z"/>
  </svg>

  <!-- Cisco Packet Tracer -->
  <svg v-else-if="name === 'Cisco Packet Tracer'" viewBox="0 0 24 24" class="h-5 w-5" role="img" :aria-label="`${name} logo`">
    <path fill="none" stroke="#1BA0D7" stroke-width="1.8" stroke-linecap="round" d="M4 13v-2m3.5 3V8m3.5 7V6m3.5 8V8m3.5 5v-2m3.5 2v-2"/>
    <rect x="6" y="16" width="12" height="3.5" rx="1" fill="#1BA0D7" opacity="0.25" stroke="#1BA0D7" stroke-width="1.2"/>
  </svg>

  <!-- Git & GitHub -->
  <svg v-else-if="name === 'Git & GitHub'" viewBox="0 0 24 24" class="h-5 w-5" role="img" :aria-label="`${name} logo`">
    <path fill="currentColor" d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.2-.4-1.3.1-2.6 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.3.2 2.4.1 2.6.7.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.8v2.7c0 .3.2.6.7.5A9.5 9.5 0 0 0 12 2.5z"/>
  </svg>

  <!-- VS Code -->
  <svg v-else-if="name === 'VS Code'" viewBox="0 0 24 24" class="h-5 w-5" role="img" :aria-label="`${name} logo`">
    <path fill="#007ACC" d="M17.6 3.1 9.8 10.3 5.2 6.8 3.5 7.7v8.6l1.7.9 4.6-3.5 7.8 7.2 2.9-1.4V4.5l-2.9-1.4zm0 4.2v9.4L12.7 12l4.9-4.7z"/>
  </svg>

  <!-- Vercel -->
  <svg v-else-if="name === 'Vercel'" viewBox="0 0 24 24" class="h-5 w-5" role="img" :aria-label="`${name} logo`">
    <path fill="currentColor" d="m12 4 9.5 16.5h-19L12 4z"/>
  </svg>

  <!-- Firebase -->
  <svg v-else-if="name === 'Firebase'" viewBox="0 0 24 24" class="h-5 w-5" role="img" :aria-label="`${name} logo`">
    <path fill="#FFA000" d="m5.5 17.2 2.2-13.5c.1-.6.9-.7 1.2-.2l2.3 4.3-5.7 9.4z"/>
    <path fill="#F57C00" d="m5.5 17.2 8.7-8.7 2.4 4.5-11.1 4.2z"/>
    <path fill="#FFCA28" d="m18.5 17.2-1.8-11c-.1-.5-.8-.7-1.1-.3L5.5 17.2l6.1 3.4c.3.2.7.2 1 0l5.9-3.4z"/>
  </svg>

  <!-- Domain AI / Data / Networking Logos -->
  <BrainCircuit v-else-if="name === 'Artificial Intelligence'" class="h-5 w-5 text-[#7C3AED] dark:text-[#A78BFA]" :aria-label="`${name} logo`" />
  <Bot v-else-if="name === 'Agentic AI Engineering'" class="h-5 w-5 text-[#2563EB] dark:text-[#93C5FD]" :aria-label="`${name} logo`" />
  <Cpu v-else-if="name === 'Machine Learning'" class="h-5 w-5 text-[#7C3AED] dark:text-[#C4B5FD]" :aria-label="`${name} logo`" />
  <BarChart3 v-else-if="name === 'Data Science'" class="h-5 w-5 text-[#2563EB] dark:text-[#93C5FD]" :aria-label="`${name} logo`" />
  <LineChart v-else-if="name === 'Python Data Analysis'" class="h-5 w-5 text-[#3776AB] dark:text-[#93C5FD]" :aria-label="`${name} logo`" />
  <Network v-else class="h-5 w-5 text-[#2563EB] dark:text-[#93C5FD]" :aria-label="`${name} logo`" />
</template>

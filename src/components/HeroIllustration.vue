<script setup lang="ts">
import { Bot, Cloud, Cpu, Network, Terminal } from 'lucide-vue-next'
</script>

<template>
  <div class="relative mx-auto w-full max-w-[460px] select-none" aria-hidden="true">
    <!-- Restrained emerald halo -->
    <div
      class="absolute inset-8 rounded-full bg-gradient-to-tr from-[#00D084]/12 via-emerald-500/8 to-teal-500/10 blur-3xl"
    />

    <!-- Systems Architecture & Agentic Topology Stage -->
    <div
      class="relative rounded-3xl glass-card p-5 sm:p-6 overflow-hidden border border-emerald-500/20"
    >
      <!-- Minimal Topology Header -->
      <div class="mb-2 flex items-center justify-between text-[11px] font-mono">
        <span class="inline-flex items-center gap-1.5 text-emerald-700 dark:text-[#39E6A1]">
          <span class="h-2 w-2 rounded-full bg-[#00D084]" />
          systems.topology
        </span>
        <span class="text-slate-500 dark:text-[#A4B2A8]">
          AI · CLOUD · LINUX
        </span>
      </div>

      <!-- Systems Architecture & Agentic Core SVG -->
      <svg
        viewBox="0 0 460 330"
        class="w-full h-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="archGrad" x1="0" y1="0" x2="460" y2="330" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#00D084" />
            <stop offset="60%" stop-color="#39E6A1" />
            <stop offset="100%" stop-color="#14b8a6" />
          </linearGradient>
          <radialGradient id="coreHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#00D084" stop-opacity="0.38" />
            <stop offset="60%" stop-color="#39E6A1" stop-opacity="0.1" />
            <stop offset="100%" stop-color="#080B09" stop-opacity="0" />
          </radialGradient>
        </defs>

        <!-- Subtle architectural coordinate grid -->
        <g stroke="#00D084" stroke-opacity="0.08" stroke-width="1">
          <path d="M20 82 H440 M20 165 H440 M20 248 H440" />
          <path d="M115 20 V310 M230 20 V310 M345 20 V310" />
        </g>

        <!-- Orbital Rings around Systems/Agent Core -->
        <circle cx="230" cy="165" r="118" stroke="url(#archGrad)" stroke-opacity="0.22" stroke-dasharray="5 7" stroke-width="1.2" class="animate-orbit-slow origin-[230px_165px]" />
        <circle cx="230" cy="165" r="76" stroke="#39E6A1" stroke-opacity="0.25" stroke-width="1.2" />
        <circle cx="230" cy="165" r="96" fill="url(#coreHalo)" />

        <!-- Network & Data Pathways -->
        <g stroke="url(#archGrad)" stroke-width="1.6" stroke-opacity="0.65">
          <path d="M98 76 L186 132" stroke-dasharray="5 5" class="topo-flow" />
          <path d="M362 76 L274 132" stroke-dasharray="5 5" class="topo-flow" />
          <path d="M98 254 L186 198" stroke-dasharray="5 5" class="topo-flow" />
          <path d="M362 254 L274 198" stroke-dasharray="5 5" class="topo-flow" />
          <path d="M98 76 H362" stroke-opacity="0.18" />
          <path d="M98 254 H362" stroke-opacity="0.18" />
        </g>

        <!-- Top-Left Node: Cloud / AWS -->
        <g>
          <rect x="44" y="48" width="112" height="52" rx="12" fill="#101713" stroke="#00D084" stroke-opacity="0.45" stroke-width="1.4" />
          <circle cx="66" cy="74" r="5" fill="#00D084" />
          <rect x="80" y="66" width="58" height="7" rx="3.5" fill="#F4F7F4" fill-opacity="0.85" />
          <rect x="80" y="79" width="42" height="5" rx="2.5" fill="#39E6A1" fill-opacity="0.55" />
        </g>

        <!-- Top-Right Node: Agentic AI -->
        <g>
          <rect x="304" y="48" width="112" height="52" rx="12" fill="#101713" stroke="#39E6A1" stroke-opacity="0.45" stroke-width="1.4" />
          <circle cx="326" cy="74" r="5" fill="#39E6A1" />
          <rect x="340" y="66" width="58" height="7" rx="3.5" fill="#F4F7F4" fill-opacity="0.85" />
          <rect x="340" y="79" width="46" height="5" rx="2.5" fill="#00D084" fill-opacity="0.55" />
        </g>

        <!-- Bottom-Left Node: Linux & OS -->
        <g>
          <rect x="44" y="230" width="112" height="52" rx="12" fill="#101713" stroke="#14b8a6" stroke-opacity="0.45" stroke-width="1.4" />
          <circle cx="66" cy="256" r="5" fill="#14b8a6" />
          <rect x="80" y="248" width="52" height="7" rx="3.5" fill="#F4F7F4" fill-opacity="0.85" />
          <rect x="80" y="261" width="60" height="5" rx="2.5" fill="#39E6A1" fill-opacity="0.55" />
        </g>

        <!-- Bottom-Right Node: DevOps & Net -->
        <g>
          <rect x="304" y="230" width="112" height="52" rx="12" fill="#101713" stroke="#00D084" stroke-opacity="0.45" stroke-width="1.4" />
          <circle cx="326" cy="256" r="5" fill="#00D084" />
          <rect x="340" y="248" width="60" height="7" rx="3.5" fill="#F4F7F4" fill-opacity="0.85" />
          <rect x="340" y="261" width="44" height="5" rx="2.5" fill="#14b8a6" fill-opacity="0.6" />
        </g>

        <!-- Central Systems & Agent Core -->
        <polygon
          points="230,118 271,141 271,189 230,212 189,189 189,141"
          fill="#101713"
          stroke="url(#archGrad)"
          stroke-width="2"
        />
        <circle cx="230" cy="165" r="21" fill="#151F19" stroke="#39E6A1" stroke-opacity="0.7" stroke-width="1.5" />
        <circle cx="230" cy="165" r="8" fill="#00D084" />
      </svg>

      <!-- Concise Domain Pillars -->
      <div class="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-2">
        <div class="flex items-center gap-2 rounded-xl border border-slate-200/70 dark:border-white/10 bg-white/80 dark:bg-[#151F19]/85 px-2.5 py-2">
          <Cpu class="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-[#00D084]" />
          <span class="truncate text-[11px] font-semibold text-slate-900 dark:text-[#F4F7F4]">Systems</span>
        </div>
        <div class="flex items-center gap-2 rounded-xl border border-slate-200/70 dark:border-white/10 bg-white/80 dark:bg-[#151F19]/85 px-2.5 py-2">
          <Bot class="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-[#39E6A1]" />
          <span class="truncate text-[11px] font-semibold text-slate-900 dark:text-[#F4F7F4]">Agentic AI</span>
        </div>
        <div class="flex items-center gap-2 rounded-xl border border-slate-200/70 dark:border-white/10 bg-white/80 dark:bg-[#151F19]/85 px-2.5 py-2">
          <Cloud class="h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
          <span class="truncate text-[11px] font-semibold text-slate-900 dark:text-[#F4F7F4]">Cloud</span>
        </div>
        <div class="flex items-center gap-2 rounded-xl border border-slate-200/70 dark:border-white/10 bg-white/80 dark:bg-[#151F19]/85 px-2.5 py-2">
          <div class="flex items-center gap-1 shrink-0 text-emerald-600 dark:text-[#00D084]">
            <Terminal class="h-3.5 w-3.5" />
            <Network class="h-3 w-3 opacity-80" />
          </div>
          <span class="truncate text-[11px] font-semibold text-slate-900 dark:text-[#F4F7F4]">Linux/Net</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
@keyframes topoFlow {
  to {
    stroke-dashoffset: -20;
  }
}

.topo-flow {
  animation: topoFlow 2.2s linear infinite;
}

@media (prefers-reduced-motion: reduce) {
  .topo-flow {
    animation: none;
  }
}
</style>

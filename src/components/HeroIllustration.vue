<script setup lang="ts">
import { BrainCircuit, Cloud, Cpu, Terminal } from 'lucide-vue-next'
</script>

<template>
  <div class="relative mx-auto w-full max-w-[460px] select-none" aria-hidden="true">
    <!-- Subtle emerald halo behind the stage -->
    <div
      class="absolute inset-6 rounded-full bg-gradient-to-tr from-emerald-500/12 via-teal-500/10 to-emerald-400/12 blur-3xl"
    />

    <!-- Main Surface Stage -->
    <div
      class="relative rounded-3xl glass-card p-5 sm:p-6 overflow-hidden border border-emerald-500/20"
    >
      <!-- Top Window Chrome -->
      <div class="mb-3 flex items-center justify-between">
        <div class="flex items-center gap-2">
          <span class="h-2.5 w-2.5 rounded-full bg-[#00D084]" />
          <span class="h-2.5 w-2.5 rounded-full bg-[#39E6A1]" />
          <span class="h-2.5 w-2.5 rounded-full bg-teal-500" />
          <span class="ml-2 font-mono text-[11px] text-slate-500 dark:text-[#A4B2A8]">
            systems_ai_core.ts
          </span>
        </div>
        <span
          class="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-700 dark:text-[#39E6A1]"
        >
          CS STUDENT · UIT
        </span>
      </div>

      <!-- Custom Engineering Workstation & Agentic Graph SVG -->
      <svg
        viewBox="0 0 460 340"
        class="w-full h-auto drop-shadow-[0_18px_35px_rgba(0,208,132,0.14)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="emeraldGrad" x1="0" y1="0" x2="460" y2="340" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#00D084" />
            <stop offset="55%" stop-color="#39E6A1" />
            <stop offset="100%" stop-color="#14b8a6" />
          </linearGradient>
          <linearGradient id="screenBg" x1="80" y1="45" x2="380" y2="235" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#080B09" />
            <stop offset="100%" stop-color="#101713" />
          </linearGradient>
          <linearGradient id="laptopBase" x1="40" y1="240" x2="420" y2="295" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#151F19" />
            <stop offset="50%" stop-color="#223027" />
            <stop offset="100%" stop-color="#151F19" />
          </linearGradient>
          <radialGradient id="aiOrb" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#39E6A1" stop-opacity="0.9" />
            <stop offset="50%" stop-color="#00D084" stop-opacity="0.55" />
            <stop offset="100%" stop-color="#14b8a6" stop-opacity="0" />
          </radialGradient>
        </defs>

        <!-- Circuit Backdrop Lines -->
        <g opacity="0.35" stroke="url(#emeraldGrad)" stroke-width="1.2">
          <path d="M24 85 H68 L84 101" />
          <path d="M436 92 H392 L376 108" />
          <path d="M36 205 H68" />
          <path d="M392 195 H426" />
          <circle cx="24" cy="85" r="3" fill="#00D084" />
          <circle cx="436" cy="92" r="3" fill="#39E6A1" />
          <circle cx="36" cy="205" r="3" fill="#14b8a6" />
          <circle cx="426" cy="195" r="3" fill="#00D084" />
        </g>

        <!-- Orbiting Ring -->
        <g class="origin-[230px_135px] animate-orbit-slow" opacity="0.3">
          <ellipse cx="230" cy="135" rx="188" ry="62" stroke="url(#emeraldGrad)" stroke-dasharray="6 8" stroke-width="1.2" />
        </g>

        <!-- Laptop Lid Outer Frame -->
        <rect
          x="74"
          y="42"
          width="312"
          height="198"
          rx="14"
          fill="#0c120e"
          stroke="url(#emeraldGrad)"
          stroke-width="2"
        />

        <!-- Inner Screen -->
        <rect x="86" y="54" width="288" height="174" rx="8" fill="url(#screenBg)" />

        <!-- Left Pane: Code Terminal inside Laptop Screen -->
        <rect x="96" y="66" width="142" height="150" rx="6" fill="#101713" stroke="#1f2e25" stroke-width="1" />
        <g>
          <rect x="106" y="78" width="46" height="6" rx="3" fill="#00D084" opacity="0.9" />
          <rect x="158" y="78" width="32" height="6" rx="3" fill="#39E6A1" opacity="0.7" />
          <rect x="106" y="94" width="84" height="5" rx="2.5" fill="#39E6A1" opacity="0.55" />
          <rect x="116" y="106" width="96" height="5" rx="2.5" fill="#A4B2A8" opacity="0.45" />
          <rect x="116" y="118" width="68" height="5" rx="2.5" fill="#14b8a6" opacity="0.65" />
          <rect x="116" y="130" width="104" height="5" rx="2.5" fill="#00D084" opacity="0.55" />
          <rect x="106" y="144" width="60" height="5" rx="2.5" fill="#39E6A1" opacity="0.7" />
          <rect x="116" y="156" width="92" height="5" rx="2.5" fill="#A4B2A8" opacity="0.4" />
          <rect x="116" y="168" width="76" height="5" rx="2.5" fill="#14b8a6" opacity="0.6" />
          <rect x="106" y="182" width="110" height="5" rx="2.5" fill="#00D084" opacity="0.5" />
          <rect x="106" y="196" width="42" height="6" rx="3" fill="#39E6A1" opacity="0.85" />
        </g>

        <!-- Right Pane: Systems & Agentic Graph inside Laptop Screen -->
        <rect x="246" y="66" width="118" height="150" rx="6" fill="#0d1410" stroke="#1f2e25" stroke-width="1" />
        <circle cx="305" cy="128" r="46" fill="url(#aiOrb)" opacity="0.55" />
        <g stroke="url(#emeraldGrad)" stroke-width="1.4" opacity="0.85">
          <line x1="270" y1="98" x2="305" y2="128" />
          <line x1="340" y1="98" x2="305" y2="128" />
          <line x1="268" y1="154" x2="305" y2="128" />
          <line x1="342" y1="154" x2="305" y2="128" />
          <line x1="270" y1="98" x2="340" y2="98" />
          <line x1="268" y1="154" x2="342" y2="154" />
        </g>
        <circle cx="305" cy="128" r="11" fill="#101713" stroke="#00D084" stroke-width="2.5" />
        <circle cx="305" cy="128" r="4" fill="#39E6A1" />
        <circle cx="270" cy="98" r="5" fill="#00D084" />
        <circle cx="340" cy="98" r="5" fill="#39E6A1" />
        <circle cx="268" cy="154" r="5" fill="#14b8a6" />
        <circle cx="342" cy="154" r="5" fill="#00D084" />
        <!-- Telemetry bar -->
        <rect x="260" y="182" width="90" height="6" rx="3" fill="#1a261f" />
        <rect x="260" y="182" width="66" height="6" rx="3" fill="url(#emeraldGrad)" />
        <rect x="260" y="195" width="90" height="5" rx="2.5" fill="#1a261f" />
        <rect x="260" y="195" width="48" height="5" rx="2.5" fill="#39E6A1" opacity="0.8" />

        <!-- Laptop Hinge & Base -->
        <path
          d="M44 244 H416 L432 274 C434 279 430 284 424 284 H36 C30 284 26 279 28 274 L44 244 Z"
          fill="url(#laptopBase)"
          stroke="url(#emeraldGrad)"
          stroke-width="1.5"
        />
        <rect x="188" y="256" width="84" height="18" rx="4" fill="#101713" stroke="#2d3e34" stroke-width="1" />
        <ellipse cx="230" cy="296" rx="175" ry="12" fill="url(#emeraldGrad)" opacity="0.16" />
      </svg>

      <!-- Bottom Pillar Badges -->
      <div class="mt-3 grid grid-cols-3 gap-2.5">
        <div
          class="flex items-center gap-2 rounded-xl border border-slate-200/70 dark:border-white/10 bg-white/80 dark:bg-[#151F19]/90 px-3 py-2 backdrop-blur-md"
        >
          <Cpu class="h-4 w-4 shrink-0 text-emerald-600 dark:text-[#00D084]" />
          <div class="min-w-0">
            <p class="truncate text-[11px] font-semibold text-slate-900 dark:text-[#F4F7F4]">Systems</p>
            <p class="truncate text-[10px] text-slate-500 dark:text-[#A4B2A8]">Engineering</p>
          </div>
        </div>
        <div
          class="flex items-center gap-2 rounded-xl border border-slate-200/70 dark:border-white/10 bg-white/80 dark:bg-[#151F19]/90 px-3 py-2 backdrop-blur-md"
        >
          <BrainCircuit class="h-4 w-4 shrink-0 text-emerald-600 dark:text-[#39E6A1]" />
          <div class="min-w-0">
            <p class="truncate text-[11px] font-semibold text-slate-900 dark:text-[#F4F7F4]">Agentic AI</p>
            <p class="truncate text-[10px] text-slate-500 dark:text-[#A4B2A8]">Exploring</p>
          </div>
        </div>
        <div
          class="flex items-center gap-2 rounded-xl border border-slate-200/70 dark:border-white/10 bg-white/80 dark:bg-[#151F19]/90 px-3 py-2 backdrop-blur-md"
        >
          <Cloud class="h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
          <div class="min-w-0">
            <p class="truncate text-[11px] font-semibold text-slate-900 dark:text-[#F4F7F4]">Cloud/Linux</p>
            <p class="truncate text-[10px] text-slate-500 dark:text-[#A4B2A8]">Learning</p>
          </div>
        </div>
      </div>

      <!-- Subtle floating code chip -->
      <div
        class="animate-float-slow hidden sm:flex absolute top-14 right-4 items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-[#101713]/95 px-3 py-1.5 text-[11px] font-mono text-[#39E6A1] shadow-lg shadow-emerald-950/50"
      >
        <Terminal class="h-3.5 w-3.5 text-[#00D084]" />
        <span>build_future()</span>
      </div>
    </div>
  </div>
</template>

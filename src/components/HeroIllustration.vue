<script setup lang="ts">
import { Code2, Layers, Sparkles, Terminal } from 'lucide-vue-next'
</script>

<template>
  <div class="relative mx-auto w-full max-w-[460px] select-none">
    <!-- Soft lavender & icy-blue ambient halo -->
    <div
      class="pointer-events-none absolute inset-8 rounded-full bg-gradient-to-tr from-[#7653B8]/20 via-[#B9A0F5]/14 to-[#8BBFEA]/20 blur-3xl"
      aria-hidden="true"
    />

    <!-- Layered Software Engineering Workspace Visual -->
    <div class="relative space-y-3">
      <div
        class="glass-card rounded-3xl p-5 border border-[#7653B8]/25 dark:border-[#B9A0F5]/20 shadow-xl"
      >
        <!-- Window Chrome -->
        <div class="mb-4 flex items-center justify-between">
          <div class="flex items-center gap-1.5" aria-hidden="true">
            <span class="h-2.5 w-2.5 rounded-full bg-[#B9A0F5]/80" />
            <span class="h-2.5 w-2.5 rounded-full bg-[#8BBFEA]/80" />
            <span class="h-2.5 w-2.5 rounded-full bg-[#E9D5FF]/85" />
          </div>
          <span class="font-mono text-[11px] font-medium text-[#706780] dark:text-[#CBD5E1]">
            jhph.workspace — systems.ts
          </span>
        </div>

        <!-- Clean Code Preview -->
        <div
          class="rounded-2xl border border-purple-200/60 dark:border-[#B9A0F5]/15 bg-[#F8F5FF]/90 dark:bg-[#0B1020]/85 p-4 font-mono text-xs leading-relaxed"
          aria-hidden="true"
        >
          <div class="flex items-center gap-2 text-[#706780] dark:text-slate-400">
            <span class="select-none opacity-50">01</span>
            <span>
              <span class="text-[#7C3AED] dark:text-[#B9A0F5]">const</span>
              <span class="text-[#302B40] dark:text-[#F8FAFC]"> engineer</span> = {
            </span>
          </div>
          <div class="flex items-center gap-2 text-[#706780] dark:text-slate-400">
            <span class="select-none opacity-50">02</span>
            <span class="pl-4">
              identity: <span class="text-[#2563EB] dark:text-[#8BBFEA]">'Software Engineering'</span>,
            </span>
          </div>
          <div class="flex items-center gap-2 text-[#706780] dark:text-slate-400">
            <span class="select-none opacity-50">03</span>
            <span class="pl-4">
              focus: [<span class="text-[#7C3AED] dark:text-[#B9A0F5]">'Systems'</span>, <span class="text-[#2563EB] dark:text-[#8BBFEA]">'Agentic AI'</span>],
            </span>
          </div>
          <div class="flex items-center gap-2 text-[#706780] dark:text-slate-400">
            <span class="select-none opacity-50">04</span>
            <span class="pl-4">
              infra: <span class="text-[#7C3AED] dark:text-[#B9A0F5]">['Linux', 'Docker', 'AWS']</span>,
            </span>
          </div>
          <div class="flex items-center gap-2 text-[#706780] dark:text-slate-400">
            <span class="select-none opacity-50">05</span>
            <span>}</span>
          </div>
        </div>

        <!-- Four Distinct Interactive Workspace Cards -->
        <div class="mt-4 grid grid-cols-2 gap-2.5">
          <!-- Card 1: Full-Stack Apps — Depth foreground reveal + subtle gradient shift -->
          <div
            tabindex="0"
            class="ws-card ws-card-fullstack group relative overflow-hidden rounded-xl border border-purple-200/70 dark:border-[#B9A0F5]/20 bg-white/85 dark:bg-[#1E1D3D]/85 p-3 flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B9A0F5]"
          >
            <span class="ws-fullstack-sheen pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden="true" />
            <div class="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#7653B8]/15 text-[#7C3AED] dark:text-[#B9A0F5] transition-transform duration-300 group-hover:scale-105 group-focus-visible:scale-105">
              <Code2 class="h-4 w-4" />
            </div>
            <div class="relative min-w-0">
              <p class="font-display text-xs font-semibold text-[#302B40] dark:text-[#F8FAFC] truncate">
                Full-Stack Apps
              </p>
              <p class="font-mono text-[10px] text-[#706780] dark:text-[#CBD5E1] truncate">
                Vue · React · FastAPI
              </p>
            </div>
          </div>

          <!-- Card 2: Agentic AI & ML — Gentle AI scanning light sweep + node pulse -->
          <div
            tabindex="0"
            class="ws-card ws-card-ai group relative overflow-hidden rounded-xl border border-blue-200/70 dark:border-[#8BBFEA]/20 bg-white/85 dark:bg-[#1E1D3D]/85 p-3 flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8BBFEA]"
          >
            <span class="ws-ai-scan pointer-events-none absolute inset-y-0 -left-1/2 w-1/2" aria-hidden="true" />
            <div class="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#8BBFEA]/20 text-[#2563EB] dark:text-[#8BBFEA]">
              <Sparkles class="h-4 w-4 transition-transform duration-300 group-hover:rotate-12 group-focus-visible:rotate-12" />
              <span class="ws-ai-dot absolute -top-0.5 -right-0.5 h-1.5 w-1.5 rounded-full bg-[#8BBFEA]" aria-hidden="true" />
            </div>
            <div class="relative min-w-0">
              <p class="font-display text-xs font-semibold text-[#302B40] dark:text-[#F8FAFC] truncate">
                Agentic AI &amp; ML
              </p>
              <p class="font-mono text-[10px] text-[#706780] dark:text-[#CBD5E1] truncate">
                Python · Workflows
              </p>
            </div>
          </div>

          <!-- Card 3: Software Systems — Orbital / network pulse + bottom signal line -->
          <div
            tabindex="0"
            class="ws-card ws-card-systems group relative overflow-hidden rounded-xl border border-purple-200/70 dark:border-[#B9A0F5]/20 bg-white/85 dark:bg-[#1E1D3D]/85 p-3 flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B9A0F5]"
          >
            <span class="ws-systems-rail pointer-events-none absolute inset-x-3 bottom-0 h-[1.5px] origin-left scale-x-0 bg-gradient-to-r from-[#B9A0F5] via-[#8BBFEA] to-transparent transition-transform duration-300 group-hover:scale-x-100 group-focus-visible:scale-x-100" aria-hidden="true" />
            <div class="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#7653B8]/15 text-[#7C3AED] dark:text-[#B9A0F5]">
              <span class="ws-systems-ring pointer-events-none absolute inset-0 rounded-lg border border-[#B9A0F5]/60 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden="true" />
              <Layers class="h-4 w-4" />
            </div>
            <div class="relative min-w-0">
              <p class="font-display text-xs font-semibold text-[#302B40] dark:text-[#F8FAFC] truncate">
                Software Systems
              </p>
              <p class="font-mono text-[10px] text-[#706780] dark:text-[#CBD5E1] truncate">
                APIs · Databases
              </p>
            </div>
          </div>

          <!-- Card 4: Cloud & Linux — Smooth vertical layered reveal + rising signal bar -->
          <div
            tabindex="0"
            class="ws-card ws-card-cloud group relative overflow-hidden rounded-xl border border-blue-200/70 dark:border-[#8BBFEA]/20 bg-white/85 dark:bg-[#1E1D3D]/85 p-3 flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8BBFEA]"
          >
            <span class="ws-cloud-layer pointer-events-none absolute inset-0 translate-y-full bg-gradient-to-t from-[#8BBFEA]/20 via-[#B9A0F5]/10 to-transparent transition-transform duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0" aria-hidden="true" />
            <span class="ws-cloud-bar pointer-events-none absolute left-0 inset-y-2 w-[2px] origin-bottom scale-y-0 rounded-full bg-gradient-to-t from-[#8BBFEA] to-[#B9A0F5] transition-transform duration-300 group-hover:scale-y-100 group-focus-visible:scale-y-100" aria-hidden="true" />
            <div class="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#8BBFEA]/20 text-[#2563EB] dark:text-[#8BBFEA]">
              <Terminal class="h-4 w-4" />
            </div>
            <div class="relative min-w-0">
              <p class="font-display text-xs font-semibold text-[#302B40] dark:text-[#F8FAFC] truncate">
                Cloud &amp; Linux
              </p>
              <p class="font-mono text-[10px] text-[#706780] dark:text-[#CBD5E1] truncate">
                Docker · AWS Study
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ws-card {
  transition:
    transform 0.32s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.32s ease,
    box-shadow 0.32s ease;
}

/* Card 1: Depth foreground lift + subtle shifting gradient */
.ws-card-fullstack:hover,
.ws-card-fullstack:focus-visible {
  transform: translateY(-3px) scale(1.015);
  border-color: rgba(185, 160, 245, 0.55);
  box-shadow: 0 12px 24px -12px rgba(118, 83, 184, 0.38);
}

.ws-fullstack-sheen {
  background: linear-gradient(125deg, rgba(185, 160, 245, 0.16), rgba(139, 191, 234, 0.14), transparent 70%);
  transition: opacity 0.32s ease;
}

/* Card 2: AI scanning light sweep + node pulse */
.ws-card-ai:hover,
.ws-card-ai:focus-visible {
  border-color: rgba(139, 191, 234, 0.6);
  box-shadow: 0 10px 22px -12px rgba(139, 191, 234, 0.35);
}

.ws-ai-scan {
  background: linear-gradient(90deg, transparent, rgba(139, 191, 234, 0.28), transparent);
  opacity: 0;
}

.ws-card-ai:hover .ws-ai-scan,
.ws-card-ai:focus-visible .ws-ai-scan {
  animation: aiScanSweep 1.1s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

@keyframes aiScanSweep {
  0% {
    transform: translateX(0);
    opacity: 0;
  }
  25% {
    opacity: 1;
  }
  100% {
    transform: translateX(320%);
    opacity: 0;
  }
}

.ws-ai-dot {
  animation: aiNodePulse 2.8s ease-in-out infinite;
}

@keyframes aiNodePulse {
  0%,
  100% {
    opacity: 0.4;
    transform: scale(0.85);
  }
  50% {
    opacity: 1;
    transform: scale(1.25);
  }
}

/* Card 3: Systems orbital/network pulse ring */
.ws-card-systems:hover,
.ws-card-systems:focus-visible {
  border-color: rgba(185, 160, 245, 0.55);
}

.ws-card-systems:hover .ws-systems-ring,
.ws-card-systems:focus-visible .ws-systems-ring {
  animation: sysPulseRing 1.2s ease-out infinite;
}

@keyframes sysPulseRing {
  0% {
    transform: scale(1);
    opacity: 0.75;
  }
  100% {
    transform: scale(1.38);
    opacity: 0;
  }
}

/* Card 4: Cloud layered vertical reveal */
.ws-card-cloud:hover,
.ws-card-cloud:focus-visible {
  border-color: rgba(139, 191, 234, 0.55);
}

@media (prefers-reduced-motion: reduce) {
  .ws-card,
  .ws-fullstack-sheen,
  .ws-systems-rail,
  .ws-cloud-layer,
  .ws-cloud-bar {
    transition: none;
  }
  .ws-card-fullstack:hover,
  .ws-card-fullstack:focus-visible {
    transform: none;
  }
  .ws-ai-dot,
  .ws-card-ai:hover .ws-ai-scan,
  .ws-card-ai:focus-visible .ws-ai-scan,
  .ws-card-systems:hover .ws-systems-ring,
  .ws-card-systems:focus-visible .ws-systems-ring {
    animation: none;
  }
}
</style>

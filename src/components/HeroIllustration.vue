<script setup lang="ts">
import { Code2, Layers, Sparkles, Terminal } from 'lucide-vue-next'
</script>

<template>
  <div class="relative mx-auto w-full max-w-[460px] select-none" aria-hidden="true">
    <!-- Soft lavender & slate-blue ambient halo -->
    <div
      class="absolute inset-8 rounded-full bg-gradient-to-tr from-[#A78BFA]/20 via-[#E9D5FF]/15 to-[#93C5FD]/20 blur-3xl"
    />

    <!-- Layered Software Engineering Workspace Visual -->
    <div class="relative space-y-3">
      <!-- Primary Code & Systems Panel -->
      <div
        class="glass-card rounded-3xl p-5 border border-[#A78BFA]/25 dark:border-[#93C5FD]/20 shadow-xl"
      >
        <!-- Window Chrome -->
        <div class="mb-4 flex items-center justify-between">
          <div class="flex items-center gap-1.5">
            <span class="h-2.5 w-2.5 rounded-full bg-[#A78BFA]/70" />
            <span class="h-2.5 w-2.5 rounded-full bg-[#93C5FD]/70" />
            <span class="h-2.5 w-2.5 rounded-full bg-[#E9D5FF]/80" />
          </div>
          <span class="font-mono text-[11px] font-medium text-[#706780] dark:text-[#CBD5E1]">
            jhph.workspace — systems.ts
          </span>
        </div>

        <!-- Clean Code Preview -->
        <div class="rounded-2xl border border-purple-200/60 dark:border-slate-700/60 bg-[#F8F5FF]/90 dark:bg-[#101827]/85 p-4 font-mono text-xs leading-relaxed">
          <div class="flex items-center gap-2 text-[#706780] dark:text-slate-400">
            <span class="select-none opacity-50">01</span>
            <span>
              <span class="text-[#7C3AED] dark:text-[#A78BFA]">const</span>
              <span class="text-[#302B40] dark:text-[#F8FAFC]"> engineer</span> = {
            </span>
          </div>
          <div class="flex items-center gap-2 text-[#706780] dark:text-slate-400">
            <span class="select-none opacity-50">02</span>
            <span class="pl-4">
              identity: <span class="text-[#2563EB] dark:text-[#93C5FD]">'Software Engineering'</span>,
            </span>
          </div>
          <div class="flex items-center gap-2 text-[#706780] dark:text-slate-400">
            <span class="select-none opacity-50">03</span>
            <span class="pl-4">
              focus: [<span class="text-[#7C3AED] dark:text-[#C4B5FD]">'Systems'</span>, <span class="text-[#2563EB] dark:text-[#93C5FD]">'Agentic AI'</span>],
            </span>
          </div>
          <div class="flex items-center gap-2 text-[#706780] dark:text-slate-400">
            <span class="select-none opacity-50">04</span>
            <span class="pl-4">
              infra: <span class="text-[#7C3AED] dark:text-[#A78BFA]">['Linux', 'Docker', 'AWS']</span>,
            </span>
          </div>
          <div class="flex items-center gap-2 text-[#706780] dark:text-slate-400">
            <span class="select-none opacity-50">05</span>
            <span>}</span>
          </div>
        </div>

        <!-- Floating Layered Architecture Badges -->
        <div class="mt-4 grid grid-cols-2 gap-2.5">
          <div
            class="animate-float-slow rounded-xl border border-purple-200/70 dark:border-slate-700/60 bg-white/85 dark:bg-[#24334D]/85 p-3 flex items-center gap-2.5"
          >
            <div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#A78BFA]/15 text-[#7C3AED] dark:text-[#C4B5FD]">
              <Code2 class="h-4 w-4" />
            </div>
            <div class="min-w-0">
              <p class="font-display text-xs font-semibold text-[#302B40] dark:text-[#F8FAFC] truncate">
                Full-Stack Apps
              </p>
              <p class="font-mono text-[10px] text-[#706780] dark:text-[#CBD5E1] truncate">
                Vue · React · FastAPI
              </p>
            </div>
          </div>

          <div
            class="rounded-xl border border-blue-200/70 dark:border-slate-700/60 bg-white/85 dark:bg-[#24334D]/85 p-3 flex items-center gap-2.5"
          >
            <div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#93C5FD]/20 text-[#2563EB] dark:text-[#93C5FD]">
              <Sparkles class="h-4 w-4" />
            </div>
            <div class="min-w-0">
              <p class="font-display text-xs font-semibold text-[#302B40] dark:text-[#F8FAFC] truncate">
                Agentic AI &amp; ML
              </p>
              <p class="font-mono text-[10px] text-[#706780] dark:text-[#CBD5E1] truncate">
                Python · Workflows
              </p>
            </div>
          </div>

          <div
            class="rounded-xl border border-purple-200/70 dark:border-slate-700/60 bg-white/85 dark:bg-[#24334D]/85 p-3 flex items-center gap-2.5"
          >
            <div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#A78BFA]/15 text-[#7C3AED] dark:text-[#A78BFA]">
              <Layers class="h-4 w-4" />
            </div>
            <div class="min-w-0">
              <p class="font-display text-xs font-semibold text-[#302B40] dark:text-[#F8FAFC] truncate">
                Software Systems
              </p>
              <p class="font-mono text-[10px] text-[#706780] dark:text-[#CBD5E1] truncate">
                APIs · Databases
              </p>
            </div>
          </div>

          <div
            class="rounded-xl border border-blue-200/70 dark:border-slate-700/60 bg-white/85 dark:bg-[#24334D]/85 p-3 flex items-center gap-2.5"
          >
            <div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#93C5FD]/20 text-[#2563EB] dark:text-[#93C5FD]">
              <Terminal class="h-4 w-4" />
            </div>
            <div class="min-w-0">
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

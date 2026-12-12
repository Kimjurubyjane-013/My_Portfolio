<script setup lang="ts">
import { ref } from 'vue'
import { Download, Menu, Moon, Sun, X } from 'lucide-vue-next'
import { PROFILE } from '../data/profile'
import { NAV_ITEMS, type AppView } from '../composables/useScrollSpy'
import { useCvDownloadUrl } from '../utils/cvDownload'

const { cvDownloadUrl } = useCvDownloadUrl()

defineProps<{
  activeNavId: string
  currentView: AppView
  isScrolled: boolean
  isDark: boolean
}>()

const emit = defineEmits<{
  (e: 'navigate', id: string): void
  (e: 'toggle-theme'): void
}>()

const mobileOpen = ref(false)

function handleNav(id: string) {
  emit('navigate', id)
  mobileOpen.value = false
}
</script>

<template>
  <header
    class="fixed top-0 inset-x-0 z-40 transition-all duration-300"
    :class="
      isScrolled || currentView !== 'home'
        ? 'py-2.5 bg-white/85 dark:bg-[#080B09]/90 backdrop-blur-xl border-b border-slate-200/70 dark:border-white/10 shadow-md shadow-slate-900/5 dark:shadow-black/40'
        : 'py-3 bg-transparent'
    "
  >
    <nav
      class="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      aria-label="Primary Navigation"
    >
      <!-- Personal Initials Logo -->
      <a
        href="#home"
        @click.prevent="handleNav('home')"
        class="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-xl shrink-0"
      >
        <div
          class="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#00D084] via-emerald-500 to-teal-500 p-[1.5px] transition-transform duration-300 group-hover:scale-105"
        >
          <div
            class="flex h-full w-full items-center justify-center rounded-[10px] bg-white dark:bg-[#080B09] font-display text-sm font-bold tracking-tight"
          >
            <span class="gradient-text">{{ PROFILE.initials }}</span>
          </div>
        </div>
        <div class="hidden xl:block">
          <p class="font-display text-sm font-semibold tracking-tight text-slate-900 dark:text-[#F4F7F4]">
            {{ PROFILE.name }}
          </p>
          <p class="text-[11px] font-medium text-slate-500 dark:text-[#A4B2A8]">
            {{ PROFILE.roleLabel }} · {{ PROFILE.universityShort }}
          </p>
        </div>
      </a>

      <!-- Desktop Navigation Links -->
      <div class="hidden lg:flex items-center gap-0.5 rounded-full px-1.5 py-1 glass-card">
        <a
          v-for="item in NAV_ITEMS"
          :key="item.id"
          :href="item.href"
          :data-nav-id="item.id"
          :aria-current="activeNavId === item.id ? 'page' : undefined"
          @click.prevent="handleNav(item.id)"
          class="relative rounded-full px-2.5 py-1.5 text-[12.5px] font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 whitespace-nowrap"
          :class="
            activeNavId === item.id
              ? 'text-[#080B09] font-semibold bg-gradient-to-r from-[#00D084] to-[#39E6A1] shadow-sm'
              : 'text-slate-600 hover:text-slate-950 dark:text-[#A4B2A8] dark:hover:text-[#F4F7F4] hover:bg-slate-200/60 dark:hover:bg-white/5'
          "
        >
          {{ item.label }}
        </a>
      </div>

      <!-- Right Controls: Theme Toggle + Download CV + Mobile Trigger -->
      <div class="flex items-center gap-2 shrink-0">
        <button
          type="button"
          @click="emit('toggle-theme')"
          :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
          :title="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
          class="flex h-9 w-9 items-center justify-center rounded-xl glass-card text-slate-700 dark:text-slate-200 hover:border-emerald-400/50 hover:text-emerald-500 dark:hover:text-emerald-300 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        >
          <Sun v-if="isDark" class="h-4 w-4" />
          <Moon v-else class="h-4 w-4" />
        </button>

        <a
          :href="cvDownloadUrl"
          download="Jue_Hnin_Pwint_Tun_CV.pdf"
          class="btn-fx btn-glow group hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#00D084] to-[#39E6A1] px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#080B09] shadow-sm cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 whitespace-nowrap"
        >
          <Download class="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
          <span>Download CV</span>
        </a>

        <button
          type="button"
          @click="mobileOpen = !mobileOpen"
          class="flex lg:hidden h-9 w-9 items-center justify-center rounded-xl glass-card text-slate-700 dark:text-slate-200 hover:border-emerald-400/50 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          :aria-expanded="mobileOpen"
          aria-label="Toggle navigation menu"
        >
          <X v-if="mobileOpen" class="h-5 w-5" />
          <Menu v-else class="h-5 w-5" />
        </button>
      </div>
    </nav>

    <!-- Mobile Dropdown Menu -->
    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="mobileOpen"
        class="lg:hidden mx-4 mt-3 rounded-2xl glass-card p-4 shadow-2xl"
      >
        <div class="flex flex-col gap-1.5">
          <a
            v-for="item in NAV_ITEMS"
            :key="item.id"
            :href="item.href"
            :data-mobile-nav-id="item.id"
            :aria-current="activeNavId === item.id ? 'page' : undefined"
            @click.prevent="handleNav(item.id)"
            class="rounded-xl px-4 py-2.5 text-sm font-medium transition-colors"
            :class="
              activeNavId === item.id
                ? 'bg-emerald-500/15 text-emerald-700 dark:text-[#39E6A1] border border-emerald-500/35'
                : 'text-slate-700 dark:text-[#A4B2A8] hover:bg-slate-200/60 dark:hover:bg-white/5'
            "
          >
            {{ item.label }}
          </a>
        </div>
        <div class="mt-3 pt-3 border-t border-slate-200/70 dark:border-white/10 sm:hidden">
          <a
            :href="cvDownloadUrl"
            download="Jue_Hnin_Pwint_Tun_CV.pdf"
            @click="mobileOpen = false"
            class="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00D084] to-[#39E6A1] px-4 py-2.5 text-sm font-semibold text-[#080B09]"
          >
            <Download class="h-4 w-4" />
            <span>Download CV</span>
          </a>
        </div>
      </div>
    </transition>
  </header>
</template>

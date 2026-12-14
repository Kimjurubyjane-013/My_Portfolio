<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { useTheme } from './composables/useTheme'
import { isHomeSectionId, useScrollSpy, type AppView } from './composables/useScrollSpy'
import BackgroundMesh from './components/BackgroundMesh.vue'
import SplashScreen from './components/SplashScreen.vue'
import Navbar from './components/Navbar.vue'
import HeroSection from './components/HeroSection.vue'
import AboutSection from './components/AboutSection.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import SkillsSection from './components/SkillsSection.vue'
import SkillsPage from './components/SkillsPage.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import HomeCertificatesSection from './components/HomeCertificatesSection.vue'
import LearningSection from './components/LearningSection.vue'
import CertificatesSection from './components/CertificatesSection.vue'
import InternshipSection from './components/InternshipSection.vue'
import ContactSection from './components/ContactSection.vue'
import FooterSection from './components/FooterSection.vue'

function getViewFromLocation(): AppView {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  if (path === '/projects') return 'projects'
  const hash = window.location.hash
  if (hash === '#/projects') return 'projects'
  if (hash === '#/skills') return 'skills'
  if (hash === '#/certificates') return 'certificates'
  if (hash === '#/internship') return 'internship'
  return 'home'
}

const currentView = ref<AppView>(getViewFromLocation())
const { isDark, toggleTheme } = useTheme()
const { activeSection, isScrolled, scrollToSection } = useScrollSpy(currentView)

const activeNavId = computed<string>(() => {
  if (currentView.value === 'skills') return 'skills'
  if (currentView.value === 'projects') return 'projects'
  if (currentView.value === 'certificates') return 'certificates'
  if (currentView.value === 'internship') return 'internship'
  return activeSection.value
})

type PageView = Exclude<AppView, 'home'>

function openPageView(page: PageView, updateHistory = true) {
  currentView.value = page
  if (page === 'projects') {
    if (updateHistory && window.location.pathname !== '/projects') {
      window.history.pushState(null, '', '/projects')
    }
  } else {
    const targetHash = `#/${page}`
    if (updateHistory && (window.location.pathname !== '/' || window.location.hash !== targetHash)) {
      window.history.pushState(null, '', `/${targetHash}`)
    }
  }
  window.scrollTo({ top: 0, behavior: 'auto' })
}

async function handleNavigate(id: string) {
  if (id === 'skills-page') {
    openPageView('skills')
    return
  }

  if (id === 'projects-page') {
    openPageView('projects')
    return
  }

  if (id === 'certificates' || id === 'internship') {
    openPageView(id)
    return
  }

  // The "Skills" nav item is already active on the Skills page; just return to top.
  if (id === 'skills' && currentView.value === 'skills') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }

  const sectionId = isHomeSectionId(id) ? id : 'home'
  const targetUrl = `/#${sectionId}`

  if (window.location.pathname !== '/' || window.location.hash !== `#${sectionId}`) {
    window.history.pushState(null, '', targetUrl)
  }

  if (currentView.value !== 'home') {
    currentView.value = 'home'
    await nextTick()
  }

  scrollToSection(sectionId, 'smooth')
}

function handleBackToHome() {
  if (window.location.pathname !== '/' || window.location.hash) {
    window.history.pushState(null, '', '/')
  }
  currentView.value = 'home'
  window.scrollTo({ top: 0, behavior: 'auto' })
}

function syncFromHistory() {
  const nextView = getViewFromLocation()

  if (nextView !== 'home') {
    openPageView(nextView, false)
    return
  }

  const hash = window.location.hash
  const rawId = hash.startsWith('#') && !hash.startsWith('#/') ? hash.slice(1) : 'home'
  const sectionId = isHomeSectionId(rawId) ? rawId : 'home'
  currentView.value = 'home'

  nextTick().then(() => {
    scrollToSection(sectionId, 'auto')
  })
}

onMounted(() => {
  syncFromHistory()
  window.addEventListener('hashchange', syncFromHistory)
  window.addEventListener('popstate', syncFromHistory)
})

onUnmounted(() => {
  window.removeEventListener('hashchange', syncFromHistory)
  window.removeEventListener('popstate', syncFromHistory)
})
</script>

<template>
  <div class="relative min-h-screen flex flex-col">
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-slate-950 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-blue-300 focus:ring-2 focus:ring-blue-400"
    >
      Skip to main content
    </a>

    <SplashScreen />
    <BackgroundMesh />

    <Navbar
      :active-nav-id="activeNavId"
      :current-view="currentView"
      :is-scrolled="isScrolled"
      :is-dark="isDark"
      @navigate="handleNavigate"
      @toggle-theme="toggleTheme"
    />

    <main id="main-content" tabindex="-1" class="flex-1 focus:outline-none">
      <!-- Keyed wrapper remounts on view change, replaying a short fade/slide-in -->
      <div :key="currentView" class="page-enter">
        <template v-if="currentView === 'home'">
          <HeroSection @navigate="handleNavigate" />
          <AboutSection />
          <ExperienceSection @navigate="handleNavigate" />
          <SkillsSection @navigate="handleNavigate" />
          <ProjectsSection @navigate="handleNavigate" />
          <HomeCertificatesSection @navigate="handleNavigate" />
          <LearningSection />
          <ContactSection @navigate="handleNavigate" />
        </template>

        <SkillsPage
          v-else-if="currentView === 'skills'"
          @back="handleBackToHome"
        />

        <ProjectsSection
          v-else-if="currentView === 'projects'"
          page-mode
          @back="handleBackToHome"
        />

        <CertificatesSection
          v-else-if="currentView === 'certificates'"
          @back="handleBackToHome"
        />

        <InternshipSection
          v-else
          @back="handleBackToHome"
        />
      </div>
    </main>

    <FooterSection />
  </div>
</template>

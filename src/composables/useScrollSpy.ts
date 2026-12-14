import { onMounted, onUnmounted, ref, type Ref } from 'vue'

export type AppView = 'home' | 'skills' | 'projects' | 'certificates' | 'internship'

export interface NavItem {
  id: string
  label: string
  href: string
}

export const HOME_SECTION_IDS = [
  'home',
  'about',
  'experience',
  'skills',
  'projects',
  'learning',
  'contact',
] as const
export type HomeSectionId = (typeof HOME_SECTION_IDS)[number]

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'certificates', label: 'Certificates', href: '#/certificates' },
  { id: 'learning', label: 'Learning', href: '#learning' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

export function isHomeSectionId(id: string): id is HomeSectionId {
  return (HOME_SECTION_IDS as readonly string[]).includes(id)
}

export function useScrollSpy(currentView: Ref<AppView>) {
  const activeSection = ref<HomeSectionId>('home')
  const isScrolled = ref<boolean>(false)
  let isProgrammaticScroll = false
  let lockTimer: number | null = null

  function clearProgrammaticLock() {
    isProgrammaticScroll = false
    if (lockTimer !== null) {
      window.clearTimeout(lockTimer)
      lockTimer = null
    }
  }

  function updateScrollState() {
    isScrolled.value = window.scrollY > 24

    if (currentView.value !== 'home') {
      return
    }

    if (isProgrammaticScroll) {
      return
    }

    const doc = document.documentElement
    const isNearBottom = window.innerHeight + window.scrollY >= doc.scrollHeight - 60
    if (isNearBottom) {
      const contactEl = document.getElementById('contact')
      if (contactEl) {
        activeSection.value = 'contact'
        return
      }
    }

    let current: HomeSectionId = 'home'
    for (const id of HOME_SECTION_IDS) {
      const element = document.getElementById(id)
      if (element) {
        const rect = element.getBoundingClientRect()
        const threshold = id === 'contact' ? Math.max(180, window.innerHeight * 0.42) : 180
        if (rect.top <= threshold) {
          current = id
        }
      }
    }

    activeSection.value = current
  }

  function scrollToSection(id: HomeSectionId, behavior: ScrollBehavior = 'smooth') {
    activeSection.value = id
    clearProgrammaticLock()
    isProgrammaticScroll = true
    lockTimer = window.setTimeout(() => {
      clearProgrammaticLock()
      updateScrollState()
    }, behavior === 'smooth' ? 1400 : 150)

    const target = document.getElementById(id)
    if (!target) return

    if (id === 'home') {
      window.scrollTo({ top: 0, behavior })
      return
    }

    target.scrollIntoView({ behavior, block: 'start' })
  }

  function handleScrollEnd() {
    if (!isProgrammaticScroll) return
    clearProgrammaticLock()
    updateScrollState()
  }

  onMounted(() => {
    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })
    window.addEventListener('resize', updateScrollState, { passive: true })
    window.addEventListener('scrollend', handleScrollEnd, { passive: true })
    window.addEventListener('wheel', clearProgrammaticLock, { passive: true })
    window.addEventListener('touchstart', clearProgrammaticLock, { passive: true })
  })

  onUnmounted(() => {
    clearProgrammaticLock()
    window.removeEventListener('scroll', updateScrollState)
    window.removeEventListener('resize', updateScrollState)
    window.removeEventListener('scrollend', handleScrollEnd)
    window.removeEventListener('wheel', clearProgrammaticLock)
    window.removeEventListener('touchstart', clearProgrammaticLock)
  })

  return {
    activeSection,
    isScrolled,
    scrollToSection,
    updateScrollState,
  }
}

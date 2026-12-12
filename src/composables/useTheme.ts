import { ref, watchEffect } from 'vue'

const STORAGE_KEY = 'portfolio-theme'

function getInitialDark(): boolean {
  if (typeof window === 'undefined') return true
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'dark') return true
    if (saved === 'light') return false
  } catch {
    // Ignore storage read errors in restricted contexts
  }
  return true
}

const isDark = ref<boolean>(getInitialDark())

export function useTheme() {
  watchEffect(() => {
    if (typeof document === 'undefined') return
    document.documentElement.classList.toggle('dark', isDark.value)
    const themeMeta = document.querySelector('meta[name="theme-color"]')
    if (themeMeta) {
      themeMeta.setAttribute('content', isDark.value ? '#040714' : '#f4f7fc')
    }
    try {
      localStorage.setItem(STORAGE_KEY, isDark.value ? 'dark' : 'light')
    } catch {
      // Ignore storage write errors
    }
  })

  function toggleTheme() {
    isDark.value = !isDark.value
  }

  return {
    isDark,
    toggleTheme,
  }
}

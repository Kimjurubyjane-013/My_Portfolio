import { nextTick, onMounted, onUnmounted, watch, type Ref } from 'vue'

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ')

/**
 * Manages modal keyboard accessibility: focuses the close button on open,
 * traps Tab / Shift+Tab inside the dialog container, closes on Escape,
 * and restores focus to the trigger element on close.
 */
export function useModalFocus(
  isOpen: () => boolean,
  containerRef: Ref<HTMLElement | null>,
  initialFocusRef: Ref<HTMLElement | null>,
  onClose: () => void,
) {
  let previousFocus: HTMLElement | null = null

  watch(
    isOpen,
    async (open, prev) => {
      if (open && !prev) {
        previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
        await nextTick()
        initialFocusRef.value?.focus()
      } else if (!open && prev) {
        previousFocus?.focus()
        previousFocus = null
      }
    },
  )

  function onKeydown(e: KeyboardEvent) {
    if (!isOpen()) return

    if (e.key === 'Escape') {
      e.preventDefault()
      onClose()
      return
    }

    if (e.key !== 'Tab' || !containerRef.value) return

    const focusables = Array.from(
      containerRef.value.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
    ).filter((el) => el.offsetParent !== null)

    if (focusables.length === 0) return

    const first = focusables[0]
    const last = focusables[focusables.length - 1]
    const active = document.activeElement

    if (e.shiftKey) {
      if (active === first || !containerRef.value.contains(active)) {
        e.preventDefault()
        last.focus()
      }
    } else if (active === last || !containerRef.value.contains(active)) {
      e.preventDefault()
      first.focus()
    }
  }

  onMounted(() => {
    window.addEventListener('keydown', onKeydown)
  })

  onUnmounted(() => {
    window.removeEventListener('keydown', onKeydown)
  })
}

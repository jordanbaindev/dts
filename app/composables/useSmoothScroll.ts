// useSmoothScroll(id) — in-page anchor jump with a feature-detected fallback.
// E01-REQ-09: browsers that don't support smooth-scroll perform an instant
// jump instead of failing silently.
export function useSmoothScroll() {
  return (hash: string) => {
    if (typeof window === 'undefined') return
    const id = hash.startsWith('#') ? hash.slice(1) : hash
    const el = document.getElementById(id)
    if (!el) return

    const supported = 'scrollBehavior' in document.documentElement.style
    if (supported) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } else {
      window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY)
    }
  }
}

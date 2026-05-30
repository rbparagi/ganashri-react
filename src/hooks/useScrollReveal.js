// ============================================================
//  useScrollReveal  —  Reusable scroll animation hook
//  Usage:
//    const ref = useScrollReveal()
//    <div ref={ref} className="reveal"> ... </div>
// ============================================================
import { useEffect, useRef } from 'react'

export default function useScrollReveal(options = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const delay = el.dataset.delay || 0
          setTimeout(() => el.classList.add('visible'), Number(delay))
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px', ...options }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return ref
}

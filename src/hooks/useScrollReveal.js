import { useEffect } from 'react'

export function useScrollReveal(selector = '.reveal, .pdc-card, .hp-card') {
  useEffect(() => {
    const els = document.querySelectorAll(selector)
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' })
      els.forEach(el => observer.observe(el))
      return () => observer.disconnect()
    } else {
      els.forEach(el => el.classList.add('is-visible'))
    }
  }, [selector])
}
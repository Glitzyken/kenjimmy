import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default defineNuxtPlugin((nuxtApp) => {
  let lenis: Lenis | null = null
  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

  const tick = (time: number) => {
    lenis?.raf(time * 1000)
  }

  const startLenis = () => {
    if (lenis || mediaQuery.matches) return
    lenis = new Lenis({
      autoRaf: false,
      lerp: 0.1,
      smoothWheel: true,
    })
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
  }

  const stopLenis = () => {
    if (!lenis) return
    gsap.ticker.remove(tick)
    lenis.destroy()
    lenis = null
  }

  const handlePreferenceChange = () => {
    if (mediaQuery.matches) {
      stopLenis()
    }
    else {
      startLenis()
    }
    ScrollTrigger.refresh()
  }

  startLenis()
  mediaQuery.addEventListener('change', handlePreferenceChange)

  nuxtApp.hook('page:finish', () => {
    if (lenis) {
      lenis.scrollTo(0, { immediate: true })
    }
    else {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
    requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })
  })

  if (import.meta.hot) {
    import.meta.hot.dispose(() => {
      mediaQuery.removeEventListener('change', handlePreferenceChange)
      stopLenis()
    })
  }

  return {
    provide: {
      getLenis: () => lenis,
    },
  }
})

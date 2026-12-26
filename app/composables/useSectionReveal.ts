import type { Ref } from 'vue'

export function useSectionReveal(targetRef: Ref<HTMLElement | null>) {
  const { $gsap } = useNuxtApp()
  let ctx: gsap.Context | null = null

  onMounted(() => {
    const el = targetRef.value
    if (!el || !$gsap) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    ctx = $gsap.context(() => {
      $gsap.from(el, {
        opacity: 0,
        y: 24,
        duration: 0.55,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true,
        },
      })
    }, el)
  })

  onBeforeUnmount(() => {
    ctx?.revert()
    ctx = null
  })
}

export function useReducedMotion() {
  const prefersReduced = ref(false)
  let mq: MediaQueryList | null = null

  const update = () => {
    prefersReduced.value = mq?.matches ?? false
  }

  onMounted(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    update()
    mq.addEventListener('change', update)
  })

  onBeforeUnmount(() => {
    mq?.removeEventListener('change', update)
  })

  return readonly(prefersReduced)
}

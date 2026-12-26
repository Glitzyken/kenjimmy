export function useToast() {
  const message = useState<string | null>('app-toast-message', () => null)
  const timer = useState<ReturnType<typeof setTimeout> | null>('app-toast-timer', () => null)

  function clearToast() {
    if (timer.value) {
      clearTimeout(timer.value)
      timer.value = null
    }
    message.value = null
  }

  function showToast(text: string, duration = 5000) {
    if (timer.value) {
      clearTimeout(timer.value)
      timer.value = null
    }
    message.value = text
    timer.value = setTimeout(() => {
      message.value = null
      timer.value = null
    }, duration)
  }

  return {
    message: readonly(message),
    showToast,
    clearToast,
  }
}

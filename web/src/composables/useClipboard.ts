import { ref, toValue } from 'vue'

export function useClipboard(delay = 1000) {
  const copied = ref(false)

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(toValue(text))
      copied.value = true
      setTimeout(() => {
        copied.value = false
      }, delay)
    } catch (e) {
      console.error('Clipboard error:', e)
    }
  }

  return { copy, copied }
}

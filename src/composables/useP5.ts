import p5 from 'p5'
import { onMounted, onUnmounted, ref } from 'vue'

export function useP5(sketch: (instance: p5) => void) {
  const continens = ref<HTMLDivElement | null>(null)
  let instance: p5 | undefined

  onMounted(() => {
    if (continens.value) {
      instance = new p5(sketch, continens.value)
    }
  })

  onUnmounted(() => {
    void instance?.remove()
  })

  return { continens }
}

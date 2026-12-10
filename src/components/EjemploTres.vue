<script setup lang="ts">
import p5 from 'p5'
import { ref } from 'vue'
import { useP5 } from '../composables/useP5'

const color = ref('#000000')
const grosor = ref(6)
let sketch: p5 | undefined

const { continens } = useP5((p) => {
  sketch = p

  p.setup = () => {
    p.createCanvas(800, 600)
    p.background(255)
    p.noLoop()
  }

  p.draw = () => {}

  p.mouseDragged = () => {
    if (p.mouseX < 0 || p.mouseX > p.width || p.mouseY < 0 || p.mouseY > p.height) return

    p.stroke(color.value)
    p.strokeWeight(grosor.value)
    p.line(p.pmouseX, p.pmouseY, p.mouseX, p.mouseY)
  }
})

function limpiar() {
  sketch?.background(255)
}
</script>

<template>
  <div class="flex flex-col items-center gap-6">
    <div
      ref="continens"
      class="sketch w-fit max-w-full shadow-[2px_2px_10px_rgba(0,0,0,0.15)]"
      role="img"
      aria-label="Lienzo blanco para dibujar con el ratón"
    ></div>
    <div class="flex flex-wrap items-center justify-center gap-4 text-sm">
      <label class="flex items-center gap-2">
        Color:
        <input v-model="color" type="color" aria-label="Color del trazo" />
      </label>
      <label class="flex items-center gap-2">
        Grosor:
        <input v-model.number="grosor" type="number" min="1" max="100" class="w-16 rounded border border-slate-400 bg-white px-2 py-1" />
      </label>
      <button type="button" class="rounded bg-red-500 px-4 py-1.5 font-medium text-white hover:bg-red-600" @click="limpiar">
        Limpiar
      </button>
    </div>
  </div>
</template>

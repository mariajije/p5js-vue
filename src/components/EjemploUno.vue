<script setup lang="ts">
import { ref } from 'vue'
import { useP5 } from '../composables/useP5'

const incrementum = ref(6)

const { continens } = useP5((p) => {
  let positionX = 400
  let prevIncrementum = incrementum.value

  p.setup = () => {
    p.createCanvas(800, 600)
  }

  p.draw = () => {
    p.background(255)
    p.fill(200, 0, 0)
    p.noStroke()
    p.circle(positionX, 300, 150)

    positionX += incrementum.value
    if (positionX > p.width + 75) positionX = -75
  }

  p.mousePressed = () => {
    if (p.mouseX < 0 || p.mouseX >= p.width || p.mouseY < 0 || p.mouseY >= p.height) return

    if (incrementum.value === 0) {
      incrementum.value = prevIncrementum
    } else {
      prevIncrementum = incrementum.value
      incrementum.value = 0
    }
  }
})
</script>

<template>
  <div class="flex flex-col items-center gap-8">
    <div ref="continens" class="sketch w-fit max-w-full shadow-[2px_2px_10px_rgba(0,0,0,0.15)]" role="img" aria-label="Un círculo rojo cruza el lienzo blanco de izquierda a derecha"></div>
    <label class="flex items-center gap-3 text-sm">
      Velocidad: {{ incrementum }}
      <input v-model.number="incrementum" type="range" min="0" max="20" step="1" class="w-72 max-w-[50vw]" />
    </label>
  </div>
</template>

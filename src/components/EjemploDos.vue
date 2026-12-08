<script setup lang="ts">
import { useP5 } from '../composables/useP5'

const { continens } = useP5((p) => {
  p.setup = () => {
    p.createCanvas(800, 600)
  }

  p.draw = () => {
    p.background(170, 220, 250)
    p.noStroke()

    p.fill(80, 180, 60)
    p.rect(0, 440, 800, 160)

    p.fill(255, 230, 60, 100)
    p.ellipse(600, 150, 140, 140)
    p.fill(255, 230, 60)
    p.ellipse(600, 150, 100, 100)

    p.fill(245, 228, 198)
    p.rect(188, 284, 224, 156)

    p.fill(150, 108, 88)
    p.rect(222, 155, 40, 80)
    p.fill(188, 108, 88)
    p.beginShape()
    p.vertex(168, 284)
    p.vertex(432, 284)
    p.vertex(300, 142)
    p.endShape(p.CLOSE)

    // Flor amarilla
    p.fill(255, 255, 100)
    p.ellipse(135, 554, 9, 10)
    p.ellipse(141, 560, 10, 9)
    p.ellipse(129, 560, 10, 9)
    p.fill(220, 120, 20)
    p.ellipse(135, 560, 9, 9)

    // Flor rosa
    p.fill(240, 140, 200)
    p.ellipse(600, 500, 12, 9)
    p.ellipse(594, 505, 9, 13)
    p.ellipse(606, 505, 9, 13)
    p.fill(255, 230, 100)
    p.ellipse(600, 505, 9, 9)

    // Briznas de hierba
    p.stroke(60, 120, 50)
    p.strokeWeight(2)
    p.line(705, 440, 700, 425)
    p.line(720, 440, 726, 424)
  }
})
</script>

<template>
  <div class="flex justify-center">
    <div ref="continens" class="sketch w-fit max-w-full shadow-[2px_2px_10px_rgba(0,0,0,0.15)]" role="img" aria-label="Una casa bajo el cielo azul, con césped y flores"></div>
  </div>
</template>

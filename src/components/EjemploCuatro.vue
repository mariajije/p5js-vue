<script setup lang="ts">
import p5 from 'p5'
import { useP5 } from '../composables/useP5'

const { continens } = useP5((p) => {
  let salutatio = 'Buenas noches'
  let locV = 100

  let colorFundi!: p5.Color
  let mane!: p5.Color
  let vespere!: p5.Color
  let noctem!: p5.Color

  p.setup = () => {
    p.createCanvas(800, 600)
    p.textSize(52)
    p.textFont('Courier New')

    colorFundi = p.color(25, 30, 60)
    mane = p.color(120, 185, 225)
    vespere = p.color(225, 125, 90)
    noctem = p.color(105, 70, 65)
  }

  p.draw = () => {
    p.background(colorFundi)

    locV += 1.5
    if (locV > p.height) locV = -100

    if (p.mouseX > 70 && p.mouseX < 170 && p.mouseY > locV && p.mouseY < locV + 100) {
      salutatio = 'Buenas días'
      colorFundi = p.lerpColor(colorFundi, mane, 0.06)
    } else if (p.mouseX > 520 && p.mouseX < 620 && p.mouseY > 250 && p.mouseY < 350) {
      salutatio = 'Buenas tardes'
      colorFundi = p.lerpColor(colorFundi, vespere, 0.06)
    } else {
      salutatio = 'Buenas noches'
      colorFundi = p.lerpColor(colorFundi, noctem, 0.06)
    }

    p.noStroke()
    p.fill(220, 230, 255)
    p.rect(70, locV, 100, 100)
    p.fill(255, 220, 60)
    p.rect(520, 250, 100, 100)
    p.fill(255)
    p.text(salutatio, 300, 500)
  }
})
</script>

<template>
  <div class="flex justify-center">
    <div
      ref="continens"
      class="sketch w-fit max-w-full shadow-[2px_2px_10px_rgba(0,0,0,0.15)]"
      role="img"
      aria-label="Animación con cuadrados y saludos que cambian al pasar el ratón"
    ></div>
  </div>
</template>

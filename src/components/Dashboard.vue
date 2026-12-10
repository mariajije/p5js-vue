<script setup lang="ts">
import { useRoute } from 'vue-router'

const items = [
  { nombre: 'Ejemplo 1', ruta: 'ejemplo-1' },
  { nombre: 'Ejemplo 2', ruta: 'ejemplo-2' },
]

const route = useRoute()
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-30 flex h-14 items-center justify-between border-b border-slate-200 bg-white px-5">
    <RouterLink to="/" class="text-xl font-bold text-slate-800">P5js-Vue</RouterLink>
    <span class="grid size-9 place-items-center rounded-full bg-sky-600 text-sm font-semibold text-white">FC</span>
  </header>

  <aside class="fixed inset-y-14 left-0 z-20 w-56 border-r border-slate-200 bg-white">
    <nav aria-label="Ejemplos" class="px-5 py-4">
      <ul class="flex flex-col gap-1">
        <li v-for="item in items" :key="item.ruta">
          <RouterLink
            :to="{ name: item.ruta }"
            class="block rounded px-2 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-blue-800"
            exact-active-class="text-blue-800"
          >
            {{ item.nombre }}
          </RouterLink>
        </li>
      </ul>
    </nav>
  </aside>

  <main class="ml-56 min-h-dvh bg-[#dfe5e7] px-5 pb-8 pt-20">
    <h1 class="mb-6 text-2xl font-bold text-green-600">
      {{ route.name === 'ejemplo-2' ? 'Ejemplo 2' : 'Ejemplo 1' }}
    </h1>
    <RouterView />
  </main>
</template>

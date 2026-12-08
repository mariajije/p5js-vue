<script setup lang="ts">
const items = [
  { nombre: 'Ejemplo 1', ruta: 'ejemplo-1' },
  { nombre: 'Ejemplo 2', ruta: 'ejemplo-2' },
]
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-30 flex h-14 items-center justify-between border-b border-gray-200 bg-white px-5">
    <RouterLink to="/" class="text-xl font-bold">P5js-Vue</RouterLink>
    <span class="grid size-9 place-items-center rounded-full bg-sky-600 text-sm text-white">FC</span>
  </header>

  <aside class="border-r border-gray-200 bg-white pt-14 lg:fixed lg:inset-y-0 lg:left-0 lg:w-56">
    <nav aria-label="Ejemplos" class="px-5 py-3">
      <ul class="flex flex-wrap gap-x-5 gap-y-2 lg:flex-col lg:gap-1">
        <li v-for="item in items" :key="item.ruta">
          <RouterLink
            :to="{ name: item.ruta }"
            class="block py-1 text-sm font-medium hover:text-blue-800"
            exact-active-class="text-blue-800"
          >
            {{ item.nombre }}
          </RouterLink>
        </li>
      </ul>
    </nav>
  </aside>

  <main class="min-h-[calc(100dvh-3.5rem)] bg-[#dfe5e7] px-4 pb-6 pt-6 lg:ml-56 lg:min-h-dvh lg:pt-20">
    <RouterView />
  </main>
</template>

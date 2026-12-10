import { createRouter, createWebHashHistory } from 'vue-router'
import Dashboard from '../components/Dashboard.vue'

export const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: Dashboard,
      children: [
        { path: '', redirect: { name: 'ejemplo-1' } },
        { path: 'ejemplo-1', name: 'ejemplo-1', component: () => import('../components/EjemploUno.vue') },
        { path: 'ejemplo-2', name: 'ejemplo-2', component: () => import('../components/EjemploDos.vue') },
        { path: 'ejemplo-3', name: 'ejemplo-3', component: () => import('../components/EjemploTres.vue') },
        { path: 'ejemplo-4', name: 'ejemplo-4', component: () => import('../components/EjemploCuatro.vue') },
      ],
    },
  ],
})

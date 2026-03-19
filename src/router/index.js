import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/AboutView.vue')
    },
    {
      path: '/catalog',
      name: 'catalog',
      component: () => import('../views/CatalogView.vue')
    },
    {
      path: '/mindray',
      name: 'mindray',
      component: () => import('../views/MindrayConfigView.vue')
    },
    {
      path: '/rent',
      name: 'rent',
      component: () => import('../views/RentView.vue')
    },
    {
      path: '/service',
      name: 'service',
      component: () => import('../views/ServiceView.vue')
    },
    {
      path: '/contacts',
      name: 'contacts',
      component: () => import('../views/ContactsView.vue')
    },
    {
      path: '/anesthesiology',
      name: 'anesthesiology',
      component: () => import('../views/Anesthesiology.vue')
    },
    {
      path: '/ultrasonic',
      name: 'ultrasonic',
      component: () => import('../views/UltrasonicDiagnostics.vue')
    },
    {
      path: '/general-surgery',
      name: 'generalSurgery',
      component: () => import('../views/GeneralSurgery.vue')
    },
    {
      path: '/radial-diagnostics',
      name: 'radialDiagnostics',
      component: () => import('../views/RadialDiognasics.vue')
    },
    {
      path: '/mindray/config/:id',   // id будет передан в компонент
      name: 'mindrayConfig',
      component: () => import('../views/MindrayConfigurator.vue')
    }
  ]
})
export default router
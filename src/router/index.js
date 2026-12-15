import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import { useArena } from '@/stores/arena'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'beranda', component: HomeView, meta: { judul: 'Beranda' } },
    { path: '/turnamen', name: 'turnamen', component: () => import('@/views/TournamentListView.vue'), meta: { judul: 'Daftar Turnamen' } },
    { path: '/turnamen/:id', name: 'detail', component: () => import('@/views/TournamentDetailView.vue'), meta: { judul: 'Detail Turnamen', kembali: 'turnamen' } },
    { path: '/daftar', name: 'daftar', component: () => import('@/views/RegisterView.vue'), meta: { judul: 'Pendaftaran Tim' } },
    { path: '/tentang', name: 'tentang', component: () => import('@/views/AboutView.vue'), meta: { judul: 'Tentang' } },
    { path: '/kontak', name: 'kontak', component: () => import('@/views/ContactView.vue'), meta: { judul: 'Kontak' } },
    { path: '/login', name: 'login', component: () => import('@/views/LoginView.vue'), meta: { judul: 'Login Panitia' } },
    { path: '/dashboard', name: 'dashboard', component: () => import('@/views/DashboardView.vue'), meta: { judul: 'Dashboard Panitia', polos: true, perluLogin: true } },
    { path: '/:pathMatch(.*)*', name: 'tidak-ada', component: () => import('@/views/NotFoundView.vue'), meta: { judul: 'Halaman tidak ditemukan' } },
  ],
  scrollBehavior(to, from, tersimpan) {
    if (tersimpan) return tersimpan
    if (to.path === from.path) return false // ganti tab atau filter: posisi tetap
    return { top: 0 }
  },
})

router.beforeEach((to) => {
  const { panitia } = useArena()
  if (to.meta.perluLogin && !panitia.value) return { name: 'login' }
  if (to.name === 'login' && panitia.value) return { name: 'dashboard' }
})

router.afterEach((to) => {
  document.title = `${to.meta.judul} | ArenaKita`
})

export default router

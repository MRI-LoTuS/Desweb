<script setup>
import { RouterLink, useRoute } from 'vue-router'
import { MENU_UTAMA } from '@/data/menu'
import { useArena } from '@/stores/arena'
import BaseButton from './BaseButton.vue'
import BrandLogo from './BrandLogo.vue'

const route = useRoute()
const { panitia } = useArena()
const aktif = (nama) => route.name === nama || (nama === 'turnamen' && route.name === 'detail')
</script>

<template>
  <header class="sticky top-0 z-30 border-b border-garis bg-white">
    <div class="wadah flex h-14 items-center justify-between lg:h-[72px]">
      <!-- Halaman detail di mobile: tombol kembali, sesuai wireframe mobile -->
      <div v-if="route.meta.kembali" class="flex items-center gap-2 lg:hidden">
        <RouterLink :to="{ name: route.meta.kembali }" class="-ml-2 grid size-11 place-items-center" aria-label="Kembali ke daftar turnamen">
          <i class="fa-solid fa-arrow-left text-lg" aria-hidden="true"></i>
        </RouterLink>
        <span class="text-lg font-bold">{{ route.meta.judul }}</span>
      </div>
      <RouterLink :to="{ name: 'beranda' }" aria-label="ArenaKita, ke beranda" :class="route.meta.kembali && 'max-lg:hidden'">
        <BrandLogo />
      </RouterLink>

      <nav class="hidden items-center gap-6 lg:flex" aria-label="Menu utama">
        <RouterLink
          v-for="m in MENU_UTAMA"
          :key="m.nama"
          :to="{ name: m.nama }"
          :aria-current="aktif(m.nama) ? 'page' : undefined"
          class="border-b-2 py-1 transition-colors hover:text-lapangan"
          :class="aktif(m.nama) ? 'border-lapangan font-semibold text-lapangan' : 'border-transparent'"
        >
          {{ m.label }}
        </RouterLink>
      </nav>

      <div class="flex items-center gap-4">
        <RouterLink
          :to="{ name: 'turnamen', hash: '#cari' }"
          class="-mr-2 grid size-11 place-items-center rounded-lg hover:text-lapangan lg:mr-0"
          aria-label="Cari turnamen"
        >
          <i class="fa-solid fa-magnifying-glass text-xl" aria-hidden="true"></i>
        </RouterLink>
        <RouterLink :to="{ name: panitia ? 'dashboard' : 'login' }" class="hidden hover:text-lapangan lg:block">
          {{ panitia ? 'Dashboard' : 'Login Panitia' }}
        </RouterLink>
        <BaseButton :to="{ name: 'daftar' }" class="max-lg:hidden">Daftarkan Tim</BaseButton>
      </div>
    </div>
  </header>
</template>

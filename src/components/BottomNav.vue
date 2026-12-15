<script setup>
import { computed, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useArena } from '@/stores/arena'
import BaseModal from './BaseModal.vue'

// Navigasi mobile dan tablet sesuai wireframe: 3 tujuan utama + lembar "Menu Lainnya".
const route = useRoute()
const { panitia } = useArena()
const terbuka = ref(false)

const MENU = [
  { nama: 'beranda', label: 'Beranda', ikon: 'fa-house', untuk: ['beranda'] },
  { nama: 'turnamen', label: 'Turnamen', ikon: 'fa-trophy', untuk: ['turnamen', 'detail'] },
  { nama: 'daftar', label: 'Daftar', ikon: 'fa-clipboard-list', untuk: ['daftar'] },
]
const LAINNYA = computed(() => [
  { nama: 'tentang', label: 'Tentang', info: 'Kenali platform ArenaKita', ikon: 'fa-circle-info' },
  { nama: 'kontak', label: 'Kontak', info: 'Hubungi tim ArenaKita', ikon: 'fa-envelope' },
  panitia.value
    ? { nama: 'dashboard', label: 'Dashboard Panitia', info: 'Kelola turnamen Anda', ikon: 'fa-table-columns' }
    : { nama: 'login', label: 'Login Panitia', info: 'Masuk untuk mengelola turnamen', ikon: 'fa-right-to-bracket' },
])
const lainnyaAktif = computed(() => LAINNYA.value.some((m) => m.nama === route.name))
</script>

<template>
  <nav
    class="fixed inset-x-0 bottom-0 z-30 border-t border-garis bg-white pb-[env(safe-area-inset-bottom)] lg:hidden"
    aria-label="Navigasi bawah"
  >
    <div class="mx-auto flex h-[72px] max-w-lg py-1">
      <RouterLink
        v-for="m in MENU"
        :key="m.nama"
        :to="{ name: m.nama }"
        :aria-current="m.untuk.includes(route.name) ? 'page' : undefined"
        class="flex flex-1 flex-col items-center justify-center gap-1 text-[13px]"
        :class="m.untuk.includes(route.name) && 'font-bold text-lapangan'"
      >
        <span class="grid h-9 w-14 place-items-center rounded-full text-lg" :class="m.untuk.includes(route.name) && 'bg-stabilo'">
          <i class="fa-solid" :class="m.ikon" aria-hidden="true"></i>
        </span>
        {{ m.label }}
      </RouterLink>
      <button
        type="button"
        aria-haspopup="dialog"
        class="flex flex-1 flex-col items-center justify-center gap-1 text-[13px]"
        :class="lainnyaAktif && 'font-bold text-lapangan'"
        @click="terbuka = true"
      >
        <span class="grid h-9 w-14 place-items-center rounded-full text-lg" :class="lainnyaAktif && 'bg-stabilo'">
          <i class="fa-solid fa-ellipsis" aria-hidden="true"></i>
        </span>
        Lainnya
      </button>
    </div>
  </nav>

  <BaseModal v-if="terbuka" judul="Menu Lainnya" lebar="max-w-lg" @tutup="terbuka = false">
    <ul class="-mt-4">
      <li v-for="m in LAINNYA" :key="m.nama" class="border-b border-garis last:border-0">
        <RouterLink :to="{ name: m.nama }" class="flex h-[76px] items-center gap-3" @click="terbuka = false">
          <span class="grid size-11 place-items-center rounded-lg bg-kapur text-lg text-lapangan">
            <i class="fa-solid" :class="m.ikon" aria-hidden="true"></i>
          </span>
          <span class="flex-1">
            <span class="block font-semibold">{{ m.label }}</span>
            <span class="block text-sm text-redup">{{ m.info }}</span>
          </span>
          <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
        </RouterLink>
      </li>
    </ul>
  </BaseModal>
</template>

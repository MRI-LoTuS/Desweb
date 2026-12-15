<script setup>
import { RouterLink } from 'vue-router'
import { MENU_UTAMA } from '@/data/menu'
import BrandLogo from './BrandLogo.vue'

const SOSIAL = [
  { ikon: 'fa-instagram', label: 'Instagram', url: 'https://www.instagram.com/' },
  { ikon: 'fa-facebook-f', label: 'Facebook', url: 'https://www.facebook.com/' },
  { ikon: 'fa-x-twitter', label: 'X (Twitter)', url: 'https://x.com/' },
]
</script>

<template>
  <!-- Ruang bawah ekstra di mobile agar tidak tertutup navigasi bawah -->
  <footer class="bg-malam pt-10 pb-[calc(96px+env(safe-area-inset-bottom))] text-kapur lg:pt-12 lg:pb-6">
    <div class="wadah">
      <div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        <div class="flex flex-col gap-4">
          <BrandLogo terang />
          <p class="leading-normal">
            Platform turnamen olahraga untuk mencari pertandingan, mendaftarkan tim, dan mengikuti jadwal di satu tempat.
          </p>
        </div>
        <nav aria-label="Menu footer">
          <h2 class="mb-2 font-semibold text-white">Menu</h2>
          <ul>
            <li v-for="m in MENU_UTAMA" :key="m.nama">
              <RouterLink :to="{ name: m.nama }" class="inline-block py-2 hover:text-stabilo">{{ m.label }}</RouterLink>
            </li>
          </ul>
        </nav>
        <div>
          <h2 class="mb-2 font-semibold text-white">Kontak</h2>
          <a href="mailto:halo@arenakita.example" class="block py-2 hover:text-stabilo">halo@arenakita.example</a>
          <p class="py-2">0812-0000-0000</p>
        </div>
        <div>
          <h2 class="mb-4 font-semibold text-white">Media Sosial</h2>
          <div class="flex gap-4">
            <a
              v-for="s in SOSIAL"
              :key="s.label"
              :href="s.url"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="s.label"
              class="grid size-11 place-items-center rounded-full bg-kapur text-lg text-tinta transition-colors hover:bg-stabilo"
            >
              <i class="fa-brands" :class="s.ikon" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </div>
      <div class="mt-10 flex flex-col gap-2 border-t border-kapur/30 pt-6 sm:flex-row sm:justify-between">
        <p>© 2026 ArenaKita</p>
        <p>Platform turnamen olahraga</p>
      </div>
    </div>
  </footer>
</template>

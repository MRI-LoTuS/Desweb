<script setup>
import { computed, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import hero from '@/assets/hero-arena.svg'
import BaseButton from '@/components/BaseButton.vue'
import MatchCard from '@/components/MatchCard.vue'
import MatchModal from '@/components/MatchModal.vue'
import SportIcon from '@/components/SportIcon.vue'
import TournamentCard from '@/components/TournamentCard.vue'
import { DAFTAR_CABANG } from '@/data/cabang'
import { useArena } from '@/stores/arena'

const router = useRouter()
const { state, lagaTerdekat } = useArena()
const kata = ref('')
const dipilih = ref(null)

// Kartu keempat hanya tampil di tablet (2 kolom) agar barisnya penuh
const KHUSUS_TABLET = 'max-md:hidden lg:hidden'
const unggulan = computed(() => state.turnamen.filter((t) => t.status !== 'Selesai').slice(0, 4))
// Satu laga per turnamen supaya kartunya beragam
const terdekat = computed(() => {
  const ada = new Set()
  return lagaTerdekat.value.filter((m) => !ada.has(m.turnamenId) && ada.add(m.turnamenId)).slice(0, 4)
})
const LANGKAH = [
  { judul: 'Pilih turnamen', isi: 'Temukan turnamen untuk timmu.' },
  { judul: 'Isi formulir pendaftaran', isi: 'Lengkapi data tim dan pemain.' },
  { judul: 'Tunggu verifikasi panitia', isi: 'Pantau konfirmasi pendaftaran.' },
]

function cari() {
  const q = kata.value.trim()
  router.push({ name: 'turnamen', query: q ? { q } : {} })
}
</script>

<template>
  <main class="flex flex-col gap-12 pt-4 lg:gap-16 lg:pt-16">
    <section class="wadah grid items-center gap-6 lg:grid-cols-[616fr_560fr]">
      <img
        :src="hero"
        alt="Ilustrasi arena malam hari dengan bola futsal, bola basket, bola voli, dan shuttlecock"
        width="1120"
        height="800"
        class="h-56 w-full rounded-2xl object-cover object-[50%_80%] sm:h-96 lg:order-2 lg:h-[400px]"
      />
      <div class="flex min-w-0 flex-col items-start gap-4 lg:gap-6">
        <p class="rounded-full bg-stabilo px-4 py-2 text-sm font-semibold text-lapangan-tua lg:text-base">Platform Turnamen Olahraga</p>
        <h1 class="text-[28px] leading-[1.15] font-bold text-balance sm:text-4xl lg:text-5xl lg:leading-[1.1]">
          Temukan dan ikuti turnamen olahraga di sekitarmu
        </h1>
        <p class="leading-normal">Lihat jadwal, hasil, dan klasemen, lalu daftarkan timmu dalam satu tempat.</p>
        <form role="search" class="relative w-full" @submit.prevent="cari">
          <i class="fa-solid fa-magnifying-glass absolute top-1/2 left-4 -translate-y-1/2 text-lg text-lapangan" aria-hidden="true"></i>
          <input
            v-model="kata"
            type="search"
            aria-label="Cari turnamen atau cabang olahraga"
            placeholder="Cari turnamen atau cabang olahraga"
            class="h-14 w-full truncate rounded-kartu border border-garis bg-kapur pr-4 pl-12 placeholder:text-redup"
          />
        </form>
        <div class="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
          <BaseButton :to="{ name: 'turnamen' }">Lihat Turnamen</BaseButton>
          <BaseButton :to="{ name: 'daftar' }" varian="outline" class="lg:hidden">Daftarkan Tim</BaseButton>
        </div>
      </div>
    </section>

    <section class="wadah">
      <h2 class="mb-4 text-xl font-bold lg:mb-6 lg:text-[28px]">Cabang Olahraga</h2>
      <ul class="geser -mx-4 flex gap-3 px-4 py-1 md:mx-0 md:grid md:grid-cols-5 md:px-0 lg:gap-6">
        <li v-for="c in DAFTAR_CABANG" :key="c" class="shrink-0">
          <RouterLink
            :to="{ name: 'turnamen', query: { cabang: c } }"
            class="group flex h-32 w-32 flex-col items-center justify-center gap-3 rounded-kartu border border-garis bg-kapur font-semibold transition-colors hover:border-lapangan-tua hover:bg-lapangan-tua hover:text-white md:w-full lg:h-40 lg:gap-4 lg:text-xl"
          >
            <span class="grid size-14 place-items-center rounded-kartu bg-white text-2xl text-lapangan group-hover:bg-stabilo group-hover:text-lapangan-tua">
              <SportIcon :cabang="c" />
            </span>
            {{ c }}
          </RouterLink>
        </li>
      </ul>
    </section>

    <section class="wadah">
      <div class="mb-4 flex items-center justify-between gap-4 lg:mb-6">
        <h2 class="text-xl font-bold lg:text-[28px]">Turnamen Unggulan</h2>
        <RouterLink :to="{ name: 'turnamen' }" class="py-2 font-semibold whitespace-nowrap text-lapangan hover:underline">Lihat semua</RouterLink>
      </div>
      <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        <TournamentCard v-for="(t, i) in unggulan" :key="t.id" :turnamen="t" :class="i === 3 && KHUSUS_TABLET" />
      </div>
    </section>

    <section v-if="terdekat.length" class="wadah">
      <h2 class="mb-4 text-xl font-bold lg:mb-6 lg:text-[28px]">Pertandingan Terdekat</h2>
      <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        <MatchCard
          v-for="(m, i) in terdekat"
          :key="m.turnamenId + m.id"
          :laga="m"
          tampil-turnamen
          :class="i === 3 && KHUSUS_TABLET"
          @pilih="dipilih = $event"
        />
      </div>
    </section>

    <section class="wadah">
      <h2 class="mb-4 text-xl font-bold lg:mb-6 lg:text-[28px]">Cara Mendaftarkan Tim</h2>
      <ol class="grid gap-4 md:grid-cols-3 lg:gap-6">
        <li v-for="(l, i) in LANGKAH" :key="l.judul" class="flex gap-4 rounded-kartu border border-garis bg-kapur p-4 md:flex-col lg:p-6">
          <span class="grid size-10 shrink-0 place-items-center rounded-full bg-lapangan font-bold text-white">{{ i + 1 }}</span>
          <div>
            <h3 class="mb-2 font-semibold lg:mb-4 lg:text-xl">{{ l.judul }}</h3>
            <p>{{ l.isi }}</p>
          </div>
        </li>
      </ol>
    </section>

    <section class="bg-lapangan-tua py-10 text-center text-white lg:py-14">
      <div class="wadah flex flex-col items-center gap-5 lg:gap-6">
        <h2 class="text-2xl leading-tight font-bold lg:text-[28px]">Punya tim dan siap bertanding?</h2>
        <p>Daftarkan timmu sekarang sebelum kuota turnamen penuh.</p>
        <BaseButton varian="stabilo" :to="{ name: 'daftar' }">Daftarkan Tim Sekarang</BaseButton>
      </div>
    </section>

    <MatchModal v-if="dipilih" :laga="dipilih" @tutup="dipilih = null">
      <template #aksi>
        <BaseButton :to="{ name: 'detail', params: { id: dipilih.turnamenId }, query: { tab: 'jadwal' } }">Lihat Turnamen</BaseButton>
      </template>
    </MatchModal>
  </main>
</template>

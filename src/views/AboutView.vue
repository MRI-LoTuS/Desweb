<script setup>
import BaseButton from '@/components/BaseButton.vue'

const NILAI = [
  { judul: 'Visi', isi: 'Menjadi ruang bersama yang memudahkan tim dan komunitas menemukan serta mengikuti turnamen olahraga.' },
  { judul: 'Misi', isi: 'Menyatukan informasi turnamen, pendaftaran tim, serta jadwal dan hasil pertandingan agar lebih mudah diakses.' },
]
const FITUR = [
  { ikon: 'fa-magnifying-glass', judul: 'Temukan Turnamen', isi: 'Jelajahi turnamen berdasarkan cabang olahraga dan temukan informasi yang sesuai untuk timmu.' },
  { ikon: 'fa-clipboard-list', judul: 'Daftarkan Tim', isi: 'Lengkapi data tim dan pemain melalui formulir pendaftaran pada turnamen pilihan.' },
  { ikon: 'fa-chart-simple', judul: 'Pantau Pertandingan', isi: 'Ikuti jadwal dan hasil pertandingan di dalam setiap turnamen yang kamu pilih.' },
]
</script>

<template>
  <main class="wadah flex flex-col gap-10 py-6 lg:gap-16 lg:py-16">
    <section>
      <h1 class="mb-4 text-[28px] leading-[1.1] font-bold lg:mb-6 lg:text-5xl">Tentang ArenaKita</h1>
      <p class="max-w-[792px] leading-normal">
        ArenaKita membantu tim dan komunitas menemukan turnamen olahraga, mendaftarkan tim, serta mengikuti jadwal dan hasil
        pertandingan di dalam setiap turnamen.
      </p>
    </section>
    <section class="grid gap-4 md:grid-cols-2 lg:gap-6" aria-label="Visi dan misi">
      <div v-for="(n, i) in NILAI" :key="n.judul" class="rounded-kartu p-6 lg:p-8" :class="i ? 'bg-kapur' : 'bg-lapangan-tua text-white'">
        <h2 class="mb-4 text-xl font-bold lg:text-[28px]">{{ n.judul }}</h2>
        <p class="leading-normal">{{ n.isi }}</p>
      </div>
    </section>
    <section>
      <h2 class="mb-4 text-xl font-bold lg:mb-6 lg:text-[28px]">Yang Bisa Kamu Lakukan</h2>
      <div class="grid gap-4 md:grid-cols-3 lg:gap-6">
        <article v-for="f in FITUR" :key="f.judul" class="rounded-kartu border border-garis p-6">
          <span class="mb-4 grid size-12 place-items-center rounded-lg bg-stabilo text-xl text-lapangan-tua">
            <i class="fa-solid" :class="f.ikon" aria-hidden="true"></i>
          </span>
          <h3 class="mb-4 text-xl font-semibold">{{ f.judul }}</h3>
          <p class="leading-normal">{{ f.isi }}</p>
        </article>
      </div>
      <BaseButton :to="{ name: 'turnamen' }" class="mt-8 max-sm:w-full">Lihat Turnamen</BaseButton>
    </section>
  </main>
</template>

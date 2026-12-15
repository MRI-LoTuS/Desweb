<script setup>
import { computed, ref } from 'vue'
import MatchCard from '@/components/MatchCard.vue'
import MatchModal from '@/components/MatchModal.vue'
import { tanggal } from '@/lib/format'

const props = defineProps({ jadwal: { type: Object, required: true } })
const FILTER = ['Semua', 'Akan Datang', 'Selesai']
const filter = ref('Semua')
const dipilih = ref(null)

const kelompok = computed(() => {
  const hasil = new Map()
  for (const m of props.jadwal.pertandingan) {
    if (filter.value !== 'Semua' && m.status !== filter.value) continue
    const judul = `${m.babak} — ${tanggal(m.tanggal)}`
    if (!hasil.has(judul)) hasil.set(judul, [])
    hasil.get(judul).push(m)
  }
  return [...hasil]
})
</script>

<template>
  <div class="flex flex-col gap-6">
    <h2 class="text-xl font-bold lg:text-[28px]">Jadwal Pertandingan</h2>
    <div class="flex w-full overflow-hidden rounded-lg border border-garis sm:w-fit" role="group" aria-label="Filter status pertandingan">
      <button
        v-for="f in FILTER"
        :key="f"
        type="button"
        :aria-pressed="filter === f"
        class="min-h-11 flex-1 border-l border-garis px-3 font-semibold whitespace-nowrap first:border-0 focus-visible:-outline-offset-4 sm:px-6"
        :class="filter === f ? 'bg-lapangan text-white' : 'bg-white hover:bg-kapur'"
        @click="filter = f"
      >
        {{ f }}
      </button>
    </div>
    <p v-if="!kelompok.length" class="rounded-lg bg-kapur p-6 text-center">Belum ada pertandingan dengan status ini.</p>
    <section v-for="[judul, laga] in kelompok" :key="judul">
      <h3 class="mb-4 text-lg font-semibold lg:text-xl">{{ judul }}</h3>
      <div class="grid gap-3">
        <MatchCard v-for="m in laga" :key="m.id" :laga="m" @pilih="dipilih = $event" />
      </div>
    </section>
    <MatchModal v-if="dipilih" :laga="dipilih" @tutup="dipilih = null" />
  </div>
</template>

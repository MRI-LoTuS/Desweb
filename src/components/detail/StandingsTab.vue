<script setup>
defineProps({ jadwal: { type: Object, required: true } })
const KOLOM = [
  { k: 'main', label: 'Main', kelas: 'max-sm:hidden' },
  { k: 'm', label: 'M' },
  { k: 's', label: 'S' },
  { k: 'k', label: 'K' },
  { k: 'poin', label: 'Poin', kelas: 'font-bold' },
]
const BARIS =
  'grid grid-cols-[36px_minmax(0,1fr)_repeat(3,32px)_48px] items-center border-garis px-2 sm:grid-cols-[48px_minmax(0,1fr)_64px_repeat(3,56px)_72px] sm:px-4'
</script>

<template>
  <div class="flex flex-col gap-6">
    <h2 class="text-xl font-bold lg:text-[28px]">Klasemen</h2>
    <p>Statistik pertandingan ditampilkan setelah hasil dikonfirmasi panitia.</p>
    <!-- Disusun dengan grid Tailwind, bukan elemen table. Atribut role menjaga maknanya bagi pembaca layar. -->
    <section v-for="(grup, g) in jadwal.klasemen" :key="g">
      <h3 class="mb-3 text-lg font-semibold lg:text-xl">Grup {{ g }}</h3>
      <div class="overflow-hidden rounded-lg border border-garis" role="table" :aria-label="`Klasemen Grup ${g}`">
        <div role="row" class="min-h-12 bg-kapur font-semibold sm:min-h-14" :class="BARIS">
          <span role="columnheader" class="text-center">Pos</span>
          <span role="columnheader" class="pl-2">Tim</span>
          <span v-for="c in KOLOM" :key="c.k" role="columnheader" class="text-center" :class="c.kelas">{{ c.label }}</span>
        </div>
        <div v-for="(r, i) in grup.baris" :key="r.tim" role="row" class="min-h-12 border-t py-2 sm:min-h-14" :class="BARIS">
          <span role="cell" class="text-center">{{ i + 1 }}</span>
          <span role="rowheader" class="pl-2" :class="r.siap ? 'font-semibold' : 'text-redup'">{{ r.tim }}</span>
          <span v-for="c in KOLOM" :key="c.k" role="cell" class="text-center tabular-nums" :class="c.kelas">{{ r[c.k] }}</span>
        </div>
      </div>
    </section>
    <p class="text-redup">M: Menang · S: Seri · K: Kalah. Menang 3 poin, seri 1 poin.</p>
  </div>
</template>

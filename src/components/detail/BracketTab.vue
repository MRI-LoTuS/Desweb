<script setup>
import { computed } from 'vue'

const props = defineProps({ jadwal: { type: Object, required: true } })
const babak = computed(() => {
  const { pf, sf, final } = props.jadwal.bagan
  return [
    { nama: 'Perempat Final', laga: pf },
    { nama: 'Semifinal', laga: sf },
    { nama: 'Final', laga: [final] },
  ]
})
const label = (id) => (id === 'F' ? 'Final' : id.replace(/(\d)/, ' $1'))
const gayaSisi = (m, s) => {
  if (!m.skor) return ''
  return m.skor[s] > m.skor[1 - s] ? 'font-bold' : 'text-redup'
}
</script>

<template>
  <div class="flex flex-col gap-6">
    <h2 class="text-xl font-bold lg:text-[28px]">Bagan Pertandingan</h2>
    <p>Sistem gugur. Pemenang setiap pertandingan maju ke babak berikutnya.</p>
    <p v-if="jadwal.juara" class="rounded-lg bg-stabilo px-4 py-3 font-semibold text-lapangan-tua">
      <i class="fa-solid fa-trophy mr-2" aria-hidden="true"></i>Juara: {{ jadwal.juara }}
    </p>
    <div class="overflow-x-auto pb-2" tabindex="0" role="group" aria-label="Bagan, geser ke samping untuk babak berikutnya">
      <div class="flex min-w-[740px] gap-12">
        <div v-for="(b, i) in babak" :key="b.nama" class="flex min-w-0 flex-1 flex-col">
          <h3 class="mb-2 text-lg font-semibold lg:text-xl">{{ b.nama }}</h3>
          <div class="flex grow flex-col">
            <!-- Tiap sel berbagi tinggi yang sama, sehingga garis penghubung selalu tepat di tengah -->
            <div v-for="(m, n) in b.laga" :key="m.id" class="relative flex flex-1 items-center py-3">
              <span v-if="i" class="absolute top-1/2 -left-6 w-6 border-t-2 border-garis" aria-hidden="true"></span>
              <span
                v-if="i < 2"
                class="absolute -right-6 h-1/2 w-6 border-r-2 border-garis"
                :class="n % 2 ? 'top-0 border-b-2' : 'top-1/2 border-t-2'"
                aria-hidden="true"
              ></span>
              <div class="w-full rounded-lg border border-garis bg-white p-4">
                <p class="mb-2 font-semibold text-lapangan">{{ label(m.id) }}</p>
                <p v-for="(sisi, s) in ['a', 'b']" :key="sisi" class="flex justify-between gap-2 py-1 leading-tight" :class="gayaSisi(m, s)">
                  <span class="min-w-0">{{ m[sisi] }}</span>
                  <span v-if="m.skor" class="tabular-nums">{{ m.skor[s] }}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <p class="text-redup">PF: Perempat Final · SF: Semifinal.</p>
  </div>
</template>

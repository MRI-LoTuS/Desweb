<script setup>
import { computed } from 'vue'
import { CABANG } from '@/data/cabang'
import { rupiah } from '@/lib/format'

const props = defineProps({ turnamen: { type: Object, required: true } })
const ketentuan = computed(() => {
  const [min, maks] = CABANG[props.turnamen.cabang].pemain
  return [
    'Tim melengkapi data tim, pemain, dan penanggung jawab.',
    `Jumlah pemain ${min} sampai ${maks} orang per tim.`,
    'Seluruh pemain berusia minimal 16 tahun.',
    'Pendaftaran dan pembayaran diselesaikan sebelum batas pendaftaran.',
    'Tim menyetujui peraturan pertandingan dan menjunjung sportivitas.',
  ]
})
</script>

<template>
  <div class="flex flex-col gap-8">
    <section>
      <h2 class="mb-4 text-xl font-bold lg:text-[28px]">Deskripsi</h2>
      <p class="max-w-[70ch] leading-normal">
        {{ turnamen.nama }} mempertemukan delapan tim {{ turnamen.cabang.toLowerCase() }} untuk bertanding, membangun
        kebersamaan, dan menjunjung sportivitas. Turnamen dimulai dengan fase grup, lalu sistem gugur dari perempat final
        sampai final.
      </p>
    </section>
    <section>
      <h2 class="mb-4 text-xl font-bold lg:text-[28px]">Syarat &amp; Ketentuan</h2>
      <ul class="flex list-disc flex-col gap-2 pl-5 leading-normal marker:text-lapangan">
        <li v-for="k in ketentuan" :key="k">{{ k }}</li>
      </ul>
    </section>
    <section>
      <h2 class="mb-4 text-xl font-bold lg:text-[28px]">Hadiah</h2>
      <ul class="overflow-hidden rounded-lg border border-garis">
        <li
          v-for="(h, i) in turnamen.hadiah"
          :key="i"
          class="flex h-14 items-center justify-between border-t border-garis px-4 first:border-0"
          :class="i === 0 ? 'bg-stabilo font-bold' : 'bg-kapur'"
        >
          <span class="font-semibold"><i class="fa-solid fa-medal mr-2" aria-hidden="true"></i>Juara {{ i + 1 }}</span>
          <span>{{ rupiah(h) }}</span>
        </li>
      </ul>
    </section>
  </div>
</template>

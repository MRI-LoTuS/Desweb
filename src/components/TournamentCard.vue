<script setup>
import { computed } from 'vue'
import { CABANG } from '@/data/cabang'
import { rentang } from '@/lib/format'
import { tanggalMulai, tanggalSelesai } from '@/lib/jadwal'
import BaseButton from './BaseButton.vue'
import QuotaBar from './QuotaBar.vue'
import StatusBadge from './StatusBadge.vue'

const props = defineProps({ turnamen: { type: Object, required: true } })
const waktu = computed(() => rentang(tanggalMulai(props.turnamen), tanggalSelesai(props.turnamen)))
</script>

<template>
  <article class="flex min-w-0 flex-col gap-4 rounded-kartu border border-garis bg-white p-4 transition-shadow hover:shadow-[0_8px_24px_rgb(6_61_40/0.12)]">
    <img :src="CABANG[turnamen.cabang].banner" alt="" class="h-40 w-full rounded-lg object-cover" loading="lazy" />
    <div class="flex flex-wrap gap-2">
      <StatusBadge :teks="turnamen.status" />
      <StatusBadge :teks="turnamen.cabang" />
    </div>
    <h3 class="text-xl leading-[1.3] font-semibold sm:min-h-[52px]">{{ turnamen.nama }}</h3>
    <ul class="flex flex-col gap-2">
      <li class="flex items-start gap-2">
        <i class="fa-solid fa-calendar w-4 pt-1 text-center text-lapangan" aria-hidden="true"></i>{{ waktu }}
      </li>
      <li class="flex items-start gap-2">
        <i class="fa-solid fa-location-dot w-4 pt-1 text-center text-lapangan" aria-hidden="true"></i>{{ turnamen.lokasi }}
      </li>
    </ul>
    <QuotaBar class="mt-auto" :terisi="turnamen.tim.length" :total="turnamen.total" />
    <BaseButton varian="outline" :to="{ name: 'detail', params: { id: turnamen.id } }" :aria-label="`Lihat Detail ${turnamen.nama}`">
      Lihat Detail
    </BaseButton>
  </article>
</template>

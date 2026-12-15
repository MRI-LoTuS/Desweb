<script setup>
import { rentang, rupiah, tanggal } from '@/lib/format'
import { batasDaftar, bisaDaftar, tanggalMulai, tanggalSelesai } from '@/lib/jadwal'
import BaseButton from './BaseButton.vue'
import QuotaBar from './QuotaBar.vue'
import StatusBadge from './StatusBadge.vue'

defineProps({ turnamen: { type: Object, required: true }, denganNama: Boolean, denganTombol: Boolean })
</script>

<template>
  <aside class="flex flex-col gap-5 rounded-kartu border border-garis bg-white p-5 lg:gap-6 lg:p-6" aria-label="Ringkasan turnamen">
    <h2 class="text-xl font-semibold">Ringkasan Turnamen</h2>
    <template v-if="denganNama">
      <p class="text-xl leading-[1.3] font-semibold text-lapangan">{{ turnamen.nama }}</p>
      <div class="flex flex-wrap gap-2">
        <StatusBadge :teks="turnamen.cabang" />
        <StatusBadge :teks="turnamen.status" />
      </div>
    </template>
    <dl class="grid gap-x-6 gap-y-3 sm:grid-cols-3 sm:gap-y-5 lg:grid-cols-1 lg:gap-y-6">
      <div class="max-sm:grid max-sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] max-sm:gap-3">
        <dt class="font-semibold sm:mb-1">Tanggal</dt>
        <dd>{{ rentang(tanggalMulai(turnamen), tanggalSelesai(turnamen)) }}</dd>
      </div>
      <div class="max-sm:grid max-sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] max-sm:gap-3">
        <dt class="font-semibold sm:mb-1">Lokasi</dt>
        <dd>{{ turnamen.lokasi }}</dd>
      </div>
      <div class="max-sm:grid max-sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] max-sm:gap-3">
        <dt class="font-semibold sm:mb-1">Batas Pendaftaran</dt>
        <dd>{{ tanggal(batasDaftar(turnamen)) }}</dd>
      </div>
    </dl>
    <QuotaBar :terisi="turnamen.tim.length" :total="turnamen.total" />
    <div class="border-t border-garis pt-4 max-sm:flex max-sm:items-center max-sm:justify-between lg:pt-6">
      <p class="font-semibold sm:mb-1">Biaya per tim</p>
      <p class="text-xl leading-tight font-bold sm:text-[28px]">{{ rupiah(turnamen.biaya) }}</p>
    </div>
    <template v-if="denganTombol">
      <BaseButton v-if="bisaDaftar(turnamen)" :to="{ name: 'daftar', query: { turnamen: turnamen.id } }" class="max-lg:hidden">
        Daftarkan Tim
      </BaseButton>
      <BaseButton v-else disabled>
        {{ turnamen.status === 'Pendaftaran Dibuka' ? 'Kuota Penuh' : 'Pendaftaran Ditutup' }}
      </BaseButton>
    </template>
  </aside>
</template>

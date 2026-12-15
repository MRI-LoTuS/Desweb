<script setup>
import { tanggal } from '@/lib/format'
import BaseButton from './BaseButton.vue'
import BaseModal from './BaseModal.vue'
import StatusBadge from './StatusBadge.vue'
import TeamLogo from './TeamLogo.vue'

defineProps({ laga: { type: Object, required: true } })
defineEmits(['tutup'])
</script>

<template>
  <BaseModal judul="Detail Pertandingan" @tutup="$emit('tutup')">
    <div class="flex flex-col gap-6">
      <div class="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-4 text-center text-lg font-semibold sm:text-xl">
        <div class="flex flex-col items-center gap-4"><TeamLogo besar :nama="laga.a" :siap="laga.siapA" />{{ laga.a }}</div>
        <span>VS</span>
        <div class="flex flex-col items-center gap-4"><TeamLogo besar :nama="laga.b" :siap="laga.siapB" />{{ laga.b }}</div>
      </div>
      <div class="flex flex-col items-center gap-2 rounded-lg bg-kapur p-6">
        <p>{{ laga.skor ? 'Skor Akhir' : 'Jam Mulai' }}</p>
        <p class="text-4xl leading-tight font-bold sm:text-5xl">
          {{ laga.skor ? `${laga.skor[0]} – ${laga.skor[1]}` : laga.jam }}
        </p>
        <StatusBadge :teks="laga.status" />
      </div>
      <dl class="grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-4 sm:grid-cols-[120px_minmax(0,1fr)]">
        <dt class="font-semibold">Turnamen</dt>
        <dd>{{ laga.turnamen }}</dd>
        <dt class="font-semibold">Babak</dt>
        <dd>{{ laga.babak }}<template v-if="laga.grup"> (Grup {{ laga.grup }})</template></dd>
        <dt class="font-semibold">Tanggal</dt>
        <dd>{{ tanggal(laga.tanggal) }}</dd>
        <dt class="font-semibold">Waktu</dt>
        <dd>{{ laga.jam }}</dd>
        <dt class="font-semibold">Lokasi</dt>
        <dd>{{ laga.lokasi }}</dd>
      </dl>
    </div>
    <template #aksi>
      <slot name="aksi" />
      <BaseButton varian="outline" @click="$emit('tutup')">Tutup</BaseButton>
    </template>
  </BaseModal>
</template>

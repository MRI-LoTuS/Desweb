<script setup>
import { tanggal } from '@/lib/format'
import StatusBadge from './StatusBadge.vue'
import TeamLogo from './TeamLogo.vue'

defineProps({ laga: { type: Object, required: true }, tampilTurnamen: Boolean })
defineEmits(['pilih'])
</script>

<template>
  <button
    type="button"
    class="@container flex w-full min-w-0 flex-col gap-3 rounded-kartu border border-garis p-4 text-left transition-colors hover:border-lapangan"
    :class="laga.status === 'Selesai' ? 'bg-kapur' : 'bg-white'"
    aria-haspopup="dialog"
    @click="$emit('pilih', laga)"
  >
    <span class="text-redup">
      <template v-if="tampilTurnamen">{{ laga.cabang }} · </template>{{ tanggal(laga.tanggal) }} · {{ laga.jam }}
    </span>
    <span v-if="tampilTurnamen">{{ laga.turnamen }}</span>
    <span class="grid w-full grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3">
      <!-- Kartu sempit: logo di atas nama. Kartu lebar: sejajar. -->
      <span class="flex min-w-0 flex-col items-center gap-2 text-center @md:flex-row @md:gap-3 @md:text-left">
        <TeamLogo :nama="laga.a" :siap="laga.siapA" />
        <span class="max-w-full min-w-0 leading-tight font-semibold break-words">{{ laga.a }}</span>
      </span>
      <span
        class="rounded-lg px-2.5 py-1 font-bold whitespace-nowrap"
        :class="laga.skor ? 'bg-lapangan-tua text-white' : 'border border-garis bg-kapur'"
      >
        {{ laga.skor ? `${laga.skor[0]} – ${laga.skor[1]}` : 'VS' }}
      </span>
      <span class="flex min-w-0 flex-col-reverse items-center gap-2 text-center @md:flex-row @md:justify-end @md:gap-3 @md:text-right">
        <span class="max-w-full min-w-0 leading-tight font-semibold break-words">{{ laga.b }}</span>
        <TeamLogo :nama="laga.b" :siap="laga.siapB" />
      </span>
    </span>
    <span class="mt-auto flex w-full items-center justify-between gap-3">
      <span class="flex min-w-0 items-start gap-2">
        <i class="fa-solid fa-location-dot pt-1 text-lapangan" aria-hidden="true"></i>{{ laga.lokasi }}
      </span>
      <StatusBadge kecil :teks="laga.status" />
    </span>
  </button>
</template>

<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import BaseButton from '@/components/BaseButton.vue'
import EmptyState from '@/components/EmptyState.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import TournamentSummary from '@/components/TournamentSummary.vue'
import BracketTab from '@/components/detail/BracketTab.vue'
import InfoTab from '@/components/detail/InfoTab.vue'
import ScheduleTab from '@/components/detail/ScheduleTab.vue'
import StandingsTab from '@/components/detail/StandingsTab.vue'
import { CABANG } from '@/data/cabang'
import { bisaDaftar, susunJadwal } from '@/lib/jadwal'
import { useArena } from '@/stores/arena'

const TAB = {
  informasi: { label: 'Informasi', isi: InfoTab },
  jadwal: { label: 'Jadwal', isi: ScheduleTab },
  klasemen: { label: 'Klasemen', isi: StandingsTab },
  bagan: { label: 'Bagan', isi: BracketTab },
}

const route = useRoute()
const { cariTurnamen } = useArena()
const turnamen = computed(() => cariTurnamen(route.params.id))
const jadwal = computed(() => turnamen.value && susunJadwal(turnamen.value))
const tab = computed(() => (route.query.tab in TAB ? route.query.tab : 'informasi'))
</script>

<template>
  <main v-if="!turnamen" class="wadah">
    <EmptyState judul="Turnamen tidak ditemukan">
      <BaseButton :to="{ name: 'turnamen' }">Lihat Daftar Turnamen</BaseButton>
    </EmptyState>
  </main>

  <main v-else class="wadah flex flex-col gap-4 py-4 lg:gap-8 lg:py-16">
    <nav class="hidden lg:block" aria-label="Breadcrumb">
      <RouterLink :to="{ name: 'beranda' }" class="hover:underline">Beranda</RouterLink> /
      <RouterLink :to="{ name: 'turnamen' }" class="hover:underline">Turnamen</RouterLink> /
      <span aria-current="page">{{ turnamen.nama }}</span>
    </nav>
    <img :src="CABANG[turnamen.cabang].banner" alt="" class="h-36 w-full rounded-2xl object-cover sm:h-52 lg:h-[280px]" />
    <div>
      <h1 class="mb-3 text-[28px] leading-[1.1] font-bold lg:mb-4 lg:text-5xl">{{ turnamen.nama }}</h1>
      <div class="flex flex-wrap gap-2">
        <StatusBadge :teks="turnamen.status" />
        <StatusBadge :teks="turnamen.cabang" />
      </div>
    </div>

    <div class="grid items-start gap-6 lg:grid-cols-[minmax(0,792fr)_minmax(0,384fr)]">
      <TournamentSummary :turnamen="turnamen" dengan-tombol class="lg:order-2" />
      <div class="min-w-0">
        <nav class="geser mb-4 flex border-b border-garis lg:mb-6" aria-label="Bagian detail turnamen">
          <RouterLink
            v-for="(t, k) in TAB"
            :key="k"
            :to="{ query: { tab: k } }"
            replace
            :aria-current="tab === k ? 'true' : undefined"
            class="flex h-14 flex-1 items-center justify-center border-b-[3px] px-3 whitespace-nowrap focus-visible:-outline-offset-4"
            :class="tab === k ? 'border-lapangan bg-kapur font-semibold text-lapangan' : 'border-transparent hover:bg-kapur'"
          >
            {{ t.label }}
          </RouterLink>
        </nav>
        <div class="lg:rounded-kartu lg:border lg:border-garis lg:p-6">
          <component :is="TAB[tab].isi" v-bind="tab === 'informasi' ? { turnamen } : { jadwal }" />
        </div>
      </div>
    </div>

    <!-- Bar pendaftaran mobile, menempel di atas navigasi bawah -->
    <div v-if="bisaDaftar(turnamen)" class="sticky bottom-[calc(72px+env(safe-area-inset-bottom))] z-20 -mx-4 border-t border-garis bg-white px-4 py-3 md:-mx-8 md:px-8 lg:hidden">
      <BaseButton :to="{ name: 'daftar', query: { turnamen: turnamen.id } }" class="w-full">Daftarkan Tim</BaseButton>
    </div>
  </main>
</template>

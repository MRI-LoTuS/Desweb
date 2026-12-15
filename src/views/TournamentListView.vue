<script setup>
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BaseButton from '@/components/BaseButton.vue'
import EmptyState from '@/components/EmptyState.vue'
import TournamentCard from '@/components/TournamentCard.vue'
import { DAFTAR_CABANG, STATUS } from '@/data/cabang'
import { useMobile } from '@/lib/useMobile'
import { useArena } from '@/stores/arena'

const PER_HALAMAN = 9
const PER_MUAT = 6

const route = useRoute()
const router = useRouter()
const mobile = useMobile()
const { state } = useArena()

// Filter disimpan di URL, jadi hasil pencarian bisa dibagikan dan tombol kembali bekerja
const ubahQuery = (baru) => {
  const query = { ...route.query, hal: undefined, ...baru }
  for (const k in query) if (!query[k]) delete query[k]
  router.replace({ query })
}
const isian = (kunci, sah) =>
  computed({
    get: () => {
      const v = String(route.query[kunci] ?? '')
      return !sah || sah.includes(v) ? v : ''
    },
    set: (v) => ubahQuery({ [kunci]: v }),
  })
const q = isian('q')
const cabang = isian('cabang', DAFTAR_CABANG)
const status = isian('status', STATUS)
const reset = () => router.replace({ query: {} })

const hasil = computed(() => {
  const kata = q.value.trim().toLowerCase()
  return state.turnamen.filter(
    (t) =>
      (!kata || `${t.nama} ${t.cabang} ${t.lokasi}`.toLowerCase().includes(kata)) &&
      (!cabang.value || t.cabang === cabang.value) &&
      (!status.value || t.status === status.value),
  )
})

const jumlahHalaman = computed(() => Math.max(1, Math.ceil(hasil.value.length / PER_HALAMAN)))
const halaman = computed(() => Math.min(jumlahHalaman.value, Math.max(1, parseInt(route.query.hal) || 1)))
const termuat = ref(PER_MUAT)
watch([q, cabang, status], () => (termuat.value = PER_MUAT))
const tampil = computed(() =>
  mobile.value
    ? hasil.value.slice(0, termuat.value)
    : hasil.value.slice((halaman.value - 1) * PER_HALAMAN, halaman.value * PER_HALAMAN),
)

const daftar = ref(null)
function keHalaman(n) {
  ubahQuery({ hal: n > 1 ? String(n) : undefined })
  daftar.value.scrollIntoView({ block: 'start' })
}

const bukaFilter = ref(Boolean(status.value))
const kolomCari = ref(null)
// Ikon kaca pembesar di header menuju #cari: langsung fokus ke kolom pencarian
async function fokusCari() {
  if (route.hash !== '#cari') return
  await nextTick()
  kolomCari.value?.focus()
  router.replace({ query: route.query })
}
onMounted(fokusCari)
watch(() => route.hash, fokusCari)
</script>

<template>
  <main class="wadah py-6 lg:py-16">
    <h1 class="mb-4 text-[28px] leading-[1.1] font-bold lg:mb-8 lg:text-5xl">Daftar Turnamen</h1>

    <div class="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-6">
      <div class="relative flex-1">
        <i class="fa-solid fa-magnifying-glass absolute top-1/2 left-4 -translate-y-1/2 text-lapangan" aria-hidden="true"></i>
        <input
          ref="kolomCari"
          v-model="q"
          type="search"
          aria-label="Cari turnamen atau cabang olahraga"
          placeholder="Cari turnamen atau cabang olahraga"
          class="h-14 w-full truncate rounded-kartu border border-garis bg-kapur pr-4 pl-12 placeholder:text-redup"
        />
      </div>

      <!-- Mobile dan tablet: pilihan cabang berupa tombol geser -->
      <div class="geser -mx-4 flex gap-2 px-4 py-1 md:mx-0 md:px-0 lg:hidden" role="group" aria-label="Cabang olahraga">
        <button
          v-for="c in ['', ...DAFTAR_CABANG]"
          :key="c"
          type="button"
          :aria-pressed="cabang === c"
          class="min-h-11 shrink-0 rounded-full border px-4 font-semibold"
          :class="cabang === c ? 'border-lapangan bg-lapangan text-white' : 'border-garis bg-kapur'"
          @click="cabang = c"
        >
          {{ c || 'Semua' }}
        </button>
      </div>
      <BaseButton varian="outline" class="self-start lg:hidden" :aria-expanded="bukaFilter" aria-controls="filter-status" @click="bukaFilter = !bukaFilter">
        <i class="fa-solid fa-filter" aria-hidden="true"></i>Filter
      </BaseButton>

      <div class="relative hidden w-[240px] lg:block">
        <select v-model="cabang" aria-label="Cabang olahraga" class="h-14 w-full appearance-none rounded-lg border border-garis bg-white pr-10 pl-4 hover:border-lapangan">
          <option value="">Cabang Olahraga</option>
          <option v-for="c in DAFTAR_CABANG" :key="c">{{ c }}</option>
        </select>
        <i class="fa-solid fa-chevron-down pointer-events-none absolute top-1/2 right-4 -translate-y-1/2" aria-hidden="true"></i>
      </div>
      <div id="filter-status" class="relative lg:block lg:w-[216px]" :class="!bukaFilter && 'max-lg:hidden'">
        <select v-model="status" aria-label="Status turnamen" class="h-14 w-full appearance-none rounded-lg border border-garis bg-white pr-10 pl-4 hover:border-lapangan">
          <option value="">{{ mobile ? 'Semua status' : 'Status' }}</option>
          <option v-for="s in STATUS" :key="s">{{ s }}</option>
        </select>
        <i class="fa-solid fa-chevron-down pointer-events-none absolute top-1/2 right-4 -translate-y-1/2" aria-hidden="true"></i>
      </div>
      <button type="button" class="hidden py-2 text-lapangan underline lg:block" @click="reset">Reset</button>
    </div>

    <section ref="daftar" class="mt-4 scroll-mt-24 lg:mt-16" aria-label="Hasil pencarian">
      <p class="mb-4 lg:mb-6" role="status">{{ hasil.length }} turnamen ditemukan</p>
      <div v-if="hasil.length" class="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        <TournamentCard v-for="t in tampil" :key="t.id" :turnamen="t" />
      </div>
      <EmptyState v-else judul="Turnamen tidak ditemukan">
        <BaseButton @click="reset">Reset Filter</BaseButton>
      </EmptyState>

      <template v-if="mobile">
        <BaseButton v-if="termuat < hasil.length" varian="outline" class="mt-4 w-full" @click="termuat += PER_MUAT">Muat lebih banyak</BaseButton>
      </template>
      <nav v-else-if="jumlahHalaman > 1" class="mt-10 flex justify-center gap-2" aria-label="Halaman">
        <BaseButton varian="outline" :disabled="halaman === 1" @click="keHalaman(halaman - 1)">Sebelumnya</BaseButton>
        <BaseButton
          v-for="n in jumlahHalaman"
          :key="n"
          :varian="n === halaman ? 'utama' : 'outline'"
          :aria-current="n === halaman ? 'page' : undefined"
          :aria-label="`Halaman ${n}`"
          @click="keHalaman(n)"
        >
          {{ n }}
        </BaseButton>
        <BaseButton varian="outline" :disabled="halaman === jumlahHalaman" @click="keHalaman(halaman + 1)">Berikutnya</BaseButton>
      </nav>
    </section>
  </main>
</template>

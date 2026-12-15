<script setup>
import { computed, ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import BaseButton from '@/components/BaseButton.vue'
import BaseModal from '@/components/BaseModal.vue'
import BrandLogo from '@/components/BrandLogo.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import ScoreModal from '@/components/dashboard/ScoreModal.vue'
import TournamentFormModal from '@/components/dashboard/TournamentFormModal.vue'
import { tanggal, waktuRelatif } from '@/lib/format'
import { susunJadwal, tanggalMulai } from '@/lib/jadwal'
import { useArena } from '@/stores/arena'

const MENU = [
  { id: 'ringkasan', label: 'Ringkasan', ikon: 'fa-table-columns' },
  { id: 'turnamen', label: 'Turnamen', ikon: 'fa-trophy' },
  { id: 'jadwal', label: 'Jadwal', ikon: 'fa-calendar' },
  { id: 'hasil', label: 'Hasil', ikon: 'fa-list-check' },
  { id: 'pendaftaran', label: 'Pendaftaran', ikon: 'fa-users' },
]
const JUDUL_LAGA = { ringkasan: 'Pertandingan Hari Ini', jadwal: 'Jadwal Pertandingan', hasil: 'Hasil Pertandingan' }

const route = useRoute()
const router = useRouter()
const arena = useArena()
const { state, panitia } = arena

const bagian = computed(() => (MENU.some((m) => m.id === route.query.bagian) ? route.query.bagian : 'ringkasan'))
const judul = computed(() => MENU.find((m) => m.id === bagian.value).label)

// Pemilih turnamen menyaring semua bagian
const pilihan = ref('')
const cocok = (id) => !pilihan.value || id === pilihan.value
const turnamen = computed(() => state.turnamen.filter((t) => cocok(t.id)))
const pendaftar = computed(() => state.pendaftaran.filter((p) => cocok(p.turnamenId)))
const hariIni = computed(() => arena.lagaHariIni.value.filter((m) => cocok(m.turnamenId)))

const statistik = computed(() => [
  { label: 'Turnamen aktif', nilai: turnamen.value.filter((t) => t.status !== 'Selesai').length, ikon: 'fa-trophy' },
  { label: 'Pertandingan hari ini', nilai: hariIni.value.length, ikon: 'fa-calendar' },
  { label: 'Pendaftar minggu ini', nilai: pendaftar.value.filter((p) => arena.umurPendaftaran(p) >= -7).length, ikon: 'fa-user-plus' },
  { label: 'Menunggu verifikasi', nilai: pendaftar.value.filter((p) => p.status === 'Menunggu').length, ikon: 'fa-hourglass-half' },
])

const URUT = { Berlangsung: 0, 'Akan Datang': 1, Selesai: 2 }
const perStatus = (a, b) => URUT[a.status] - URUT[b.status]
const perJam = (a, b) => a.jam.localeCompare(b.jam)
const laga = computed(() => {
  if (bagian.value === 'ringkasan') return [...hariIni.value].sort((a, b) => perStatus(a, b) || perJam(a, b)).slice(0, 5)
  const semua = turnamen.value.flatMap((t) => susunJadwal(t).pertandingan)
  if (bagian.value === 'hasil') return semua.filter((m) => m.skor).sort((a, b) => b.tanggal - a.tanggal || perJam(a, b))
  // Skor hanya bisa diisi kalau kedua tim sudah diketahui
  return semua.filter((m) => !m.skor && m.siap).sort((a, b) => perStatus(a, b) || a.tanggal - b.tanggal || perJam(a, b))
})

const tampilPendaftar = computed(() => (bagian.value === 'ringkasan' ? pendaftar.value.slice(0, 5) : pendaftar.value))
const namaTurnamen = (id) => arena.cariTurnamen(id)?.nama
const penuh = (id) => {
  const t = arena.cariTurnamen(id)
  return t.tim.length >= t.total
}

const modal = ref(null) // { jenis: 'skor' | 'turnamen' | 'hapus', data }
const tutup = () => (modal.value = null)
function simpanSkor(skor) {
  const { turnamenId, id } = modal.value.data
  arena.simpanSkor(turnamenId, id, skor)
  tutup()
}
function simpanTurnamen(data) {
  arena.simpanTurnamen(data, modal.value.data?.id)
  tutup()
}
function hapus() {
  const { id } = modal.value.data
  arena.hapusTurnamen(id)
  if (pilihan.value === id) pilihan.value = ''
  tutup()
}
function keluar() {
  arena.keluar()
  router.push({ name: 'login' })
}

const KOLOM_LAGA = 'md:grid md:grid-cols-[88px_minmax(0,1fr)_120px_124px] md:items-center md:gap-4'
const KOLOM_TURNAMEN = 'xl:grid xl:grid-cols-[minmax(0,1fr)_104px_112px_48px_176px_88px] xl:items-center xl:gap-4'
</script>

<template>
  <div class="lg:flex">
    <aside class="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col justify-between gap-6 overflow-y-auto bg-malam px-4 py-6 text-kapur lg:flex">
      <div>
        <BrandLogo terang />
        <nav class="mt-8 flex flex-col gap-2" aria-label="Menu panitia">
          <RouterLink
            v-for="m in MENU"
            :key="m.id"
            :to="{ query: { bagian: m.id } }"
            :aria-current="bagian === m.id ? 'page' : undefined"
            class="flex h-12 items-center gap-4 rounded-lg px-4"
            :class="bagian === m.id ? 'bg-stabilo font-semibold text-lapangan-tua' : 'hover:bg-white/10'"
          >
            <i class="fa-solid w-5 text-center" :class="m.ikon" aria-hidden="true"></i>{{ m.label }}
          </RouterLink>
        </nav>
      </div>
      <div class="flex flex-col gap-4 border-t border-white/25 pt-6">
        <RouterLink :to="{ name: 'beranda' }" class="flex items-center gap-3 px-4 py-1 hover:text-stabilo">
          <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>Lihat Website
        </RouterLink>
        <BaseButton varian="outline" ukuran="kecil" @click="keluar">Keluar</BaseButton>
      </div>
    </aside>

    <div class="min-w-0 flex-1">
      <header class="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-garis bg-white px-4 md:px-8">
        <h1 class="text-xl font-bold lg:text-[28px]">
          <span class="lg:hidden">Dashboard Panitia</span>
          <span class="max-lg:hidden">{{ judul }}</span>
        </h1>
        <div class="flex min-w-0 items-center gap-3 max-lg:hidden">
          <span class="grid size-8 shrink-0 place-items-center rounded-full bg-lapangan text-white">
            <i class="fa-solid fa-user text-sm" aria-hidden="true"></i>
          </span>
          <span class="truncate">{{ panitia }}</span>
        </div>
        <div class="flex lg:hidden">
          <RouterLink :to="{ name: 'beranda' }" class="grid size-11 place-items-center" aria-label="Lihat website">
            <i class="fa-solid fa-arrow-up-right-from-square text-lg" aria-hidden="true"></i>
          </RouterLink>
          <button type="button" class="grid size-11 place-items-center" aria-label="Keluar" @click="keluar">
            <i class="fa-solid fa-right-from-bracket text-lg" aria-hidden="true"></i>
          </button>
        </div>
      </header>

      <main class="flex flex-col gap-4 p-4 md:gap-6 md:p-8">
        <nav class="geser -mx-4 flex gap-2 px-4 py-1 md:-mx-8 md:px-8 lg:hidden" aria-label="Menu panitia">
          <RouterLink
            v-for="m in MENU"
            :key="m.id"
            :to="{ query: { bagian: m.id } }"
            :aria-current="bagian === m.id ? 'page' : undefined"
            class="flex h-11 shrink-0 items-center rounded-lg border px-4"
            :class="bagian === m.id ? 'border-lapangan bg-lapangan font-semibold text-white' : 'border-garis'"
          >
            {{ m.label }}
          </RouterLink>
        </nav>

        <div class="relative w-full md:w-96">
          <select
            v-model="pilihan"
            aria-label="Pilih turnamen"
            class="h-11 w-full appearance-none truncate rounded-lg border border-garis bg-white pr-10 pl-4 hover:border-lapangan"
          >
            <option value="">Semua turnamen</option>
            <option v-for="t in state.turnamen" :key="t.id" :value="t.id">{{ t.nama }}</option>
          </select>
          <i class="fa-solid fa-chevron-down pointer-events-none absolute top-1/2 right-4 -translate-y-1/2" aria-hidden="true"></i>
        </div>

        <ul v-if="bagian === 'ringkasan'" class="grid grid-cols-2 gap-4 xl:grid-cols-4 xl:gap-6">
          <li v-for="s in statistik" :key="s.label" class="flex flex-col justify-between gap-4 rounded-kartu bg-kapur p-4">
            <span class="flex items-start justify-between gap-2">
              {{ s.label }}<i class="fa-solid pt-1 text-lapangan" :class="s.ikon" aria-hidden="true"></i>
            </span>
            <span class="text-4xl leading-none font-bold lg:text-5xl">{{ s.nilai }}</span>
          </li>
        </ul>

        <div
          v-if="bagian !== 'turnamen'"
          class="grid items-start gap-4 md:gap-6"
          :class="bagian === 'ringkasan' && 'xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]'"
        >
          <section v-if="JUDUL_LAGA[bagian]" class="min-w-0 overflow-hidden rounded-kartu border border-garis">
            <h2 class="px-4 py-4 text-xl font-bold md:px-6">{{ JUDUL_LAGA[bagian] }}</h2>
            <div class="hidden bg-kapur px-6 py-2.5 text-sm font-semibold" :class="KOLOM_LAGA" aria-hidden="true">
              <span>Jam</span><span>Pertandingan</span><span>Status</span><span>Aksi</span>
            </div>
            <p v-if="!laga.length" class="border-t border-garis px-4 py-8 text-center">Tidak ada pertandingan di sini.</p>
            <article
              v-for="m in laga"
              :key="m.turnamenId + m.id"
              class="flex flex-wrap items-center gap-3 border-t border-garis px-4 py-4 md:px-6"
              :class="KOLOM_LAGA"
            >
              <p class="max-md:w-full">
                {{ m.jam }}
                <span v-if="bagian !== 'ringkasan'" class="text-sm text-redup md:block">{{ tanggal(m.tanggal) }}</span>
              </p>
              <div class="min-w-0 max-md:w-full">
                <h3 class="font-semibold">
                  {{ m.a }} <span class="text-lapangan">{{ m.skor ? `${m.skor[0]} – ${m.skor[1]}` : 'vs' }}</span> {{ m.b }}
                </h3>
                <p class="mt-1 text-sm text-redup">{{ m.turnamen }} · {{ m.babak }}</p>
              </div>
              <div><StatusBadge kecil :teks="m.status" /></div>
              <BaseButton
                varian="outline"
                ukuran="kecil"
                class="max-md:ml-auto"
                :disabled="!m.siap"
                :aria-label="`${m.skor ? 'Ubah' : 'Input'} Skor ${m.a} vs ${m.b}`"
                @click="modal = { jenis: 'skor', data: m }"
              >
                {{ m.skor ? 'Ubah Skor' : 'Input Skor' }}
              </BaseButton>
            </article>
            <RouterLink
              v-if="bagian === 'ringkasan'"
              :to="{ query: { bagian: 'jadwal' } }"
              class="block border-t border-garis px-4 py-3 text-sm font-semibold text-lapangan underline md:px-6"
            >
              Lihat semua jadwal
            </RouterLink>
          </section>

          <section
            v-if="bagian === 'ringkasan' || bagian === 'pendaftaran'"
            class="min-w-0 overflow-hidden rounded-kartu border border-garis"
          >
            <h2 class="px-4 py-4 text-xl font-bold">{{ bagian === 'ringkasan' ? 'Pendaftaran Terbaru' : 'Semua Pendaftaran' }}</h2>
            <p v-if="!tampilPendaftar.length" class="border-t border-garis px-4 py-8 text-center">Belum ada pendaftaran.</p>
            <article v-for="p in tampilPendaftar" :key="p.kode" class="border-t border-garis px-4 py-3">
              <div class="flex items-start justify-between gap-3">
                <div class="min-w-0">
                  <h3 class="font-semibold break-words">{{ p.namaTim }}</h3>
                  <p class="text-sm text-redup">{{ namaTurnamen(p.turnamenId) }}</p>
                </div>
                <div class="shrink-0 text-right">
                  <StatusBadge kecil :teks="p.status" />
                  <p class="mt-1 text-sm">{{ waktuRelatif(arena.umurPendaftaran(p)) }}</p>
                </div>
              </div>
              <template v-if="bagian === 'pendaftaran'">
                <p class="mt-2 text-sm break-words">
                  {{ p.kode }} · {{ p.namaManajer }} · {{ p.hp }} · {{ p.email }} · {{ p.jumlahPemain }} pemain
                </p>
                <div v-if="p.status === 'Menunggu'" class="mt-3 flex flex-wrap items-center gap-2">
                  <BaseButton
                    ukuran="kecil"
                    :disabled="penuh(p.turnamenId)"
                    :aria-label="`Terima ${p.namaTim}`"
                    @click="arena.verifikasi(p.kode, true)"
                  >
                    Terima
                  </BaseButton>
                  <BaseButton ukuran="kecil" varian="outline" :aria-label="`Tolak ${p.namaTim}`" @click="arena.verifikasi(p.kode, false)">
                    Tolak
                  </BaseButton>
                  <span v-if="penuh(p.turnamenId)" class="text-sm text-galat">Kuota turnamen sudah penuh.</span>
                </div>
              </template>
            </article>
            <RouterLink
              v-if="bagian === 'ringkasan'"
              :to="{ query: { bagian: 'pendaftaran' } }"
              class="block border-t border-garis px-4 py-3 text-sm font-semibold text-lapangan underline"
            >
              Lihat semua
            </RouterLink>
          </section>
        </div>

        <section v-if="bagian === 'ringkasan' || bagian === 'turnamen'" class="overflow-hidden rounded-kartu border border-garis">
          <div class="flex flex-wrap items-center justify-between gap-3 px-4 py-3 md:px-6">
            <h2 class="text-xl font-bold">Turnamen Saya</h2>
            <BaseButton ukuran="kecil" @click="modal = { jenis: 'turnamen', data: null }">
              <i class="fa-solid fa-plus" aria-hidden="true"></i>Tambah Turnamen
            </BaseButton>
          </div>
          <div class="hidden bg-kapur px-6 py-2.5 text-sm font-semibold" :class="KOLOM_TURNAMEN" aria-hidden="true">
            <span>Nama</span><span>Cabang</span><span>Tanggal</span><span>Kuota</span><span>Status</span><span>Aksi</span>
          </div>
          <p v-if="!turnamen.length" class="border-t border-garis px-4 py-8 text-center">Belum ada turnamen.</p>
          <article
            v-for="t in turnamen"
            :key="t.id"
            class="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-garis px-4 py-3 md:px-6"
            :class="KOLOM_TURNAMEN"
          >
            <h3 class="font-semibold max-xl:w-full">
              <RouterLink :to="{ name: 'detail', params: { id: t.id } }" class="hover:text-lapangan hover:underline">{{ t.nama }}</RouterLink>
            </h3>
            <span>{{ t.cabang }}</span>
            <span>{{ tanggal(tanggalMulai(t)) }}</span>
            <span>{{ t.tim.length }}/{{ t.total }}</span>
            <div><StatusBadge kecil :teks="t.status" /></div>
            <div class="flex max-xl:ml-auto">
              <button
                type="button"
                class="grid size-11 place-items-center rounded-lg hover:bg-kapur hover:text-lapangan"
                :aria-label="`Edit ${t.nama}`"
                @click="modal = { jenis: 'turnamen', data: t }"
              >
                <i class="fa-solid fa-pen" aria-hidden="true"></i>
              </button>
              <button
                type="button"
                class="grid size-11 place-items-center rounded-lg text-galat hover:bg-[#fde8e6]"
                :aria-label="`Hapus ${t.nama}`"
                @click="modal = { jenis: 'hapus', data: t }"
              >
                <i class="fa-solid fa-trash" aria-hidden="true"></i>
              </button>
            </div>
          </article>
        </section>
      </main>
    </div>

    <ScoreModal v-if="modal?.jenis === 'skor'" :laga="modal.data" @tutup="tutup" @simpan="simpanSkor" />
    <TournamentFormModal v-if="modal?.jenis === 'turnamen'" :turnamen="modal.data" @tutup="tutup" @simpan="simpanTurnamen" />
    <BaseModal v-if="modal?.jenis === 'hapus'" judul="Hapus Turnamen?" lebar="max-w-lg" @tutup="tutup">
      <p>{{ modal.data.nama }} beserta jadwal dan pendaftarannya akan dihapus dan tidak bisa dikembalikan.</p>
      <template #aksi>
        <BaseButton varian="outline" @click="tutup">Batal</BaseButton>
        <BaseButton varian="bahaya" @click="hapus">Hapus</BaseButton>
      </template>
    </BaseModal>
  </div>
</template>

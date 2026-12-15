import { computed, reactive, ref, watch } from 'vue'
import { pendaftaranAwal, turnamenAwal } from '@/data/turnamen'
import { hariIni, keInput, keTanggal, selisihHari } from '@/lib/format'
import { susunJadwal } from '@/lib/jadwal'

// Penyimpanan sederhana pengganti backend: state reaktif + localStorage.
const KUNCI = 'arenakita:v1'

function muat() {
  try {
    const data = JSON.parse(localStorage.getItem(KUNCI))
    if (Array.isArray(data?.turnamen) && Array.isArray(data?.pendaftaran)) return data
  } catch {
    // data rusak atau penyimpanan diblokir: pakai data awal
  }
  return { turnamen: turnamenAwal(), pendaftaran: pendaftaranAwal() }
}

const state = reactive(muat())

watch(state, (nilai) => {
  try {
    localStorage.setItem(KUNCI, JSON.stringify(nilai))
  } catch {
    // mode privat tanpa penyimpanan: aplikasi tetap jalan selama tab terbuka
  }
}, { deep: true })

const cariTurnamen = (id) => state.turnamen.find((t) => t.id === id)

const semuaLaga = computed(() => state.turnamen.flatMap((t) => susunJadwal(t).pertandingan))

const lagaHariIni = computed(() => {
  const kini = hariIni().getTime()
  return semuaLaga.value.filter((m) => m.tanggal.getTime() === kini)
})

const URUT_STATUS = { Berlangsung: 0, 'Akan Datang': 1 }
const lagaTerdekat = computed(() =>
  semuaLaga.value
    .filter((m) => m.status !== 'Selesai' && m.siap && m.tanggal >= hariIni())
    .sort((a, b) => URUT_STATUS[a.status] - URUT_STATUS[b.status] || a.tanggal - b.tanggal || a.jam.localeCompare(b.jam)),
)

const HURUF = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
function buatKode() {
  let kode
  do {
    kode = 'AK-' + Array.from({ length: 6 }, () => HURUF[Math.floor(Math.random() * HURUF.length)]).join('')
  } while (state.pendaftaran.some((p) => p.kode === kode))
  return kode
}

const samaNama = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase()

function namaTimTerpakai(turnamenId, nama) {
  return (
    cariTurnamen(turnamenId)?.tim.some((n) => samaNama(n, nama)) ||
    state.pendaftaran.some((p) => p.turnamenId === turnamenId && p.status !== 'Ditolak' && samaNama(p.namaTim, nama))
  )
}

function kirimPendaftaran(data) {
  const baru = { ...data, kode: buatKode(), status: 'Menunggu', waktu: keInput(new Date()) }
  state.pendaftaran.unshift(baru)
  return baru
}

const umurPendaftaran = (p) => (p.waktu ? selisihHari(keTanggal(p.waktu), hariIni()) : p.waktuH)

function verifikasi(kode, diterima) {
  const p = state.pendaftaran.find((x) => x.kode === kode)
  const t = p && cariTurnamen(p.turnamenId)
  if (!t || p.status !== 'Menunggu') return false
  if (diterima) {
    if (t.tim.length >= t.total) return false
    t.tim.push(p.namaTim)
  }
  p.status = diterima ? 'Diterima' : 'Ditolak'
  return true
}

function simpanSkor(turnamenId, lagaId, skor) {
  const t = cariTurnamen(turnamenId)
  t.hasil[lagaId] = skor
  if (t.live === lagaId) t.live = null
  if (lagaId === 'F') t.status = 'Selesai'
}

function simpanTurnamen(data, id) {
  if (id) return Object.assign(cariTurnamen(id), data)
  const dasar = data.nama.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'turnamen'
  let baru = dasar
  for (let i = 2; cariTurnamen(baru); i++) baru = `${dasar}-${i}`
  state.turnamen.unshift({ ...data, id: baru, tim: [], hasil: {}, live: null, total: 8 })
}

function hapusTurnamen(id) {
  state.turnamen = state.turnamen.filter((t) => t.id !== id)
  state.pendaftaran = state.pendaftaran.filter((p) => p.turnamenId !== id)
}

// Sesi panitia (demo, tanpa server). Kata sandi tidak pernah disimpan.
const panitia = ref(sessionStorage.getItem('arenakita:panitia'))
function masuk(email) {
  panitia.value = email
  sessionStorage.setItem('arenakita:panitia', email)
}
function keluar() {
  panitia.value = null
  sessionStorage.removeItem('arenakita:panitia')
}

export function useArena() {
  return {
    state, cariTurnamen, lagaHariIni, lagaTerdekat, namaTimTerpakai, kirimPendaftaran,
    umurPendaftaran, verifikasi, simpanSkor, simpanTurnamen, hapusTurnamen, panitia, masuk, keluar,
  }
}

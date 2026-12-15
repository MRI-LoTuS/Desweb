const HARI = 86400000

export function hariIni() {
  const d = new Date()
  return new Date(d.getFullYear(), d.getMonth(), d.getDate())
}

export function tambahHari(tanggal, n) {
  const d = new Date(tanggal)
  d.setDate(d.getDate() + n)
  return d
}

// Tanggal bisa berupa selisih hari (data contoh) atau "YYYY-MM-DD" (input panitia)
export function keTanggal(nilai) {
  if (typeof nilai === 'number') return tambahHari(hariIni(), nilai)
  const [t, b, h] = nilai.split('-').map(Number)
  return new Date(t, b - 1, h)
}

export function keInput(d) {
  const dua = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${dua(d.getMonth() + 1)}-${dua(d.getDate())}`
}

export const selisihHari = (a, b) => Math.round((a - b) / HARI)

const fmt = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
const fmtPendek = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short' })
export const tanggal = (d) => fmt.format(d)
export const rentang = (a, b) =>
  a.getFullYear() === b.getFullYear() ? `${fmtPendek.format(a)} – ${fmt.format(b)}` : `${fmt.format(a)} – ${fmt.format(b)}`

export const rupiah = (n) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n)

export const inisial = (nama) =>
  nama.replace(/^PB /, '').split(/\s+/).map((k) => k[0]).join('').slice(0, 2).toUpperCase()

export function waktuRelatif(h) {
  const n = -h
  return n <= 0 ? 'Hari ini' : n === 1 ? 'Kemarin' : `${n} hari lalu`
}

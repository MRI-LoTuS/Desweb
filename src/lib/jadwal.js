import { keTanggal, tambahHari } from './format'

// Format turnamen: 8 tim, 2 grup berisi 4 tim, lalu sistem gugur dari perempat final.
// Jadwal, klasemen, dan bagan dihitung dari satu sumber (t.hasil) sehingga selalu cocok.
const HARI_GRUP = [
  [[0, 1], [2, 3]],
  [[0, 2], [1, 3]],
  [[0, 3], [1, 2]],
]
const JAM = ['16.00', '17.30', '19.00', '20.30']
export const LAMA_TURNAMEN = 5

export const tanggalMulai = (t) => keTanggal(t.mulai ?? t.mulaiH)
export const tanggalSelesai = (t) => tambahHari(tanggalMulai(t), LAMA_TURNAMEN)
export const batasDaftar = (t) => keTanggal(t.batas ?? t.batasH)
export const bisaDaftar = (t) => t.status === 'Pendaftaran Dibuka' && t.tim.length < t.total

export function susunJadwal(t) {
  const mulai = tanggalMulai(t)
  const peserta = Array.from({ length: 8 }, (_, i) => ({ nama: t.tim[i] ?? `Slot ${i + 1}`, siap: Boolean(t.tim[i]) }))
  const grup = { A: peserta.slice(0, 4), B: peserta.slice(4) }

  const laga = (id, babak, hari, urut, a, b) => {
    const skor = t.hasil[id] ?? null
    return {
      id, babak, a: a.nama, b: b.nama, siapA: a.siap, siapB: b.siap,
      siap: a.siap && b.siap,
      skor,
      status: skor ? 'Selesai' : t.live === id ? 'Berlangsung' : 'Akan Datang',
      tanggal: tambahHari(mulai, hari),
      jam: JAM[urut],
      lokasi: t.lokasi,
      turnamenId: t.id, turnamen: t.nama, cabang: t.cabang,
    }
  }

  const pertandingan = []
  HARI_GRUP.forEach((pasangan, hari) => {
    let urut = 0
    for (const g of ['A', 'B'])
      for (const [x, y] of pasangan)
        pertandingan.push({
          ...laga(`G${pertandingan.length + 1}`, 'Fase Grup', hari, urut++, grup[g][x], grup[g][y]),
          grup: g,
        })
  })

  const klasemen = {}
  for (const g of ['A', 'B']) {
    const lagaGrup = pertandingan.filter((m) => m.grup === g)
    const baris = grup[g].map((p) => {
      const r = { tim: p.nama, siap: p.siap, main: 0, m: 0, s: 0, k: 0, selisih: 0, poin: 0 }
      for (const l of lagaGrup) {
        if (!l.skor || (l.a !== p.nama && l.b !== p.nama)) continue
        const [kita, lawan] = l.a === p.nama ? l.skor : [l.skor[1], l.skor[0]]
        r.main++
        r.selisih += kita - lawan
        if (kita > lawan) { r.m++; r.poin += 3 }
        else if (kita === lawan) { r.s++; r.poin += 1 }
        else r.k++
      }
      return r
    })
    baris.sort((x, y) => y.poin - x.poin || y.selisih - x.selisih)
    klasemen[g] = { baris, tuntas: lagaGrup.every((l) => l.skor) }
  }

  const peringkat = (n, g) =>
    klasemen[g].tuntas
      ? { nama: klasemen[g].baris[n - 1].tim, siap: true }
      : { nama: n === 1 ? `Juara Grup ${g}` : `Peringkat ${n} Grup ${g}`, siap: false }
  const pemenang = (m) =>
    m.skor
      ? { nama: m.skor[0] > m.skor[1] ? m.a : m.b, siap: m.siap }
      : { nama: `Pemenang ${m.id.replace(/(\d)/, ' $1')}`, siap: false }

  const pf = [
    laga('PF1', 'Perempat Final', 3, 0, peringkat(1, 'A'), peringkat(4, 'B')),
    laga('PF2', 'Perempat Final', 3, 1, peringkat(2, 'B'), peringkat(3, 'A')),
    laga('PF3', 'Perempat Final', 3, 2, peringkat(1, 'B'), peringkat(4, 'A')),
    laga('PF4', 'Perempat Final', 3, 3, peringkat(2, 'A'), peringkat(3, 'B')),
  ]
  const sf = [
    laga('SF1', 'Semifinal', 4, 1, pemenang(pf[0]), pemenang(pf[1])),
    laga('SF2', 'Semifinal', 4, 2, pemenang(pf[2]), pemenang(pf[3])),
  ]
  const final = laga('F', 'Final', 5, 2, pemenang(sf[0]), pemenang(sf[1]))

  return { pertandingan: [...pertandingan, ...pf, ...sf, final], klasemen, bagan: { pf, sf, final }, juara: final.skor ? pemenang(final).nama : null }
}

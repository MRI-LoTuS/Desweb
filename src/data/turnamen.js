// Data contoh. Tanggal ditulis sebagai selisih hari dari hari ini (mulaiH, batasH)
// supaya turnamen yang "Berlangsung" selalu punya pertandingan hari ini.
const TIM = {
  Futsal: ['Garuda Muda FC', 'Elang Timur', 'Rajawali Futsal', 'Bintang Utara', 'Samudra FC', 'Banteng Kota', 'Cakra United', 'Pelita Jaya Muda'],
  Basket: ['Satria Hoops', 'Merapi Ballers', 'Nusantara Five', 'Kampus Timur', 'Jala Basket', 'Harimau Court', 'Arjuna Squad', 'Delta Dunk'],
  'Bulu Tangkis': ['PB Melati', 'PB Cendana', 'PB Angkasa', 'PB Mutiara', 'PB Suryakarta', 'PB Wijaya', 'PB Anggrek', 'PB Pratama'],
  Voli: ['Voli Bahari', 'Srikandi Spike', 'Tornado VC', 'Mahakam Voli', 'Garda Net', 'Kencana VC', 'Borneo Smash', 'Langit Biru'],
  'E-sport': ['Nusa Gaming', 'Pixel Warriors', 'Komodo Esports', 'Byte Force', 'Lintas Dimensi', 'Aksara GG', 'Phoenix Five', 'Zenith Squad'],
}

function acak(biji) {
  let s = biji
  return (min, maks) => {
    s = (s * 1103515245 + 12345) % 2147483648
    return min + Math.floor((s / 2147483648) * (maks - min + 1))
  }
}

const URUTAN = [
  ...Array.from({ length: 12 }, (_, i) => `G${i + 1}`),
  'PF1', 'PF2', 'PF3', 'PF4', 'SF1', 'SF2', 'F',
]

function buatSkor(cabang, id, r) {
  const gugur = !id.startsWith('G')
  if (cabang === 'Futsal' || cabang === 'Basket') {
    const [min, maks] = cabang === 'Futsal' ? [0, 6] : [58, 91]
    const a = r(min, maks)
    let b = r(min, maks)
    if (a === b && (gugur || cabang === 'Basket')) b += 1
    return [a, b]
  }
  const menang = cabang === 'E-sport' ? 2 : 3
  const kalah = r(0, menang - 1)
  return r(0, 1) ? [menang, kalah] : [kalah, menang]
}

function buat(no, id, nama, cabang, status, lokasi, biaya, hadiah, opsi) {
  const { jumlahTim = 8, selesai = 0, ...tanggal } = opsi
  const r = acak(no * 7919)
  // Susunan tim diputar agar tiap turnamen tidak identik
  const tim = TIM[cabang].map((_, i) => TIM[cabang][(i * 3 + no) % 8]).slice(0, jumlahTim)
  const hasil = {}
  URUTAN.slice(0, selesai).forEach((m) => (hasil[m] = buatSkor(cabang, m, r)))
  return {
    id, nama, cabang, status, lokasi, biaya, hadiah, tim, hasil, total: 8,
    live: status === 'Berlangsung' ? URUTAN[selesai] : null,
    ...tanggal,
  }
}

const B = 'Pendaftaran Dibuka'
const L = 'Berlangsung'
const S = 'Selesai'

export const turnamenAwal = () => [
  buat(1, 'futsal-antar-tim', 'Turnamen Futsal Antar Tim', 'Futsal', B, 'GOR Kecamatan, Balikpapan', 350000, [5000000, 3000000, 1500000], { mulaiH: 21, batasH: 14, jumlahTim: 5 }),
  buat(2, 'liga-basket-mahasiswa', 'Liga Basket Mahasiswa Jabodetabek', 'Basket', L, 'GOR Kampus Utama, Depok', 500000, [10000000, 6000000, 3000000], { mulaiH: -2, batasH: -10, selesai: 9 }),
  buat(3, 'bulu-tangkis-komunitas', 'Kejuaraan Bulu Tangkis Antar Komunitas', 'Bulu Tangkis', B, 'Hall Bulu Tangkis Kota, Bandung', 300000, [4000000, 2500000, 1000000], { mulaiH: 28, batasH: 20, jumlahTim: 6 }),
  buat(4, 'piala-voli-persahabatan', 'Piala Voli Persahabatan', 'Voli', B, 'Lapangan Voli Alun-Alun, Samarinda', 250000, [3000000, 2000000, 1000000], { mulaiH: 17, batasH: 10, jumlahTim: 3 }),
  buat(5, 'esport-antar-tim', 'Turnamen E-sport Antar Tim', 'E-sport', L, 'Arena Gim Pusat Kota, Surabaya', 200000, [7500000, 4000000, 2000000], { mulaiH: -3, batasH: -9, selesai: 13 }),
  buat(6, 'liga-futsal-komunitas', 'Liga Futsal Komunitas', 'Futsal', S, 'Lapangan Futsal Sentra, Yogyakarta', 300000, [4000000, 2000000, 1000000], { mulaiH: -30, batasH: -40, selesai: 19 }),
  buat(7, 'piala-basket-antar-klub', 'Piala Basket Antar Klub', 'Basket', B, 'GOR Basket Merdeka, Makassar', 450000, [8000000, 5000000, 2500000], { mulaiH: 35, batasH: 25, jumlahTim: 2 }),
  buat(8, 'bulu-tangkis-persahabatan', 'Turnamen Bulu Tangkis Persahabatan', 'Bulu Tangkis', S, 'Hall Serbaguna, Semarang', 250000, [3000000, 1500000, 750000], { mulaiH: -24, batasH: -32, selesai: 19 }),
  buat(9, 'kejuaraan-voli-antar-tim', 'Kejuaraan Voli Antar Tim', 'Voli', L, 'GOR Voli Mandala, Malang', 350000, [5000000, 3000000, 1500000], { mulaiH: -4, batasH: -12, selesai: 17 }),
  buat(10, 'piala-futsal-pelajar', 'Piala Futsal Pelajar', 'Futsal', B, 'GOR Pelajar, Balikpapan', 200000, [3000000, 2000000, 1000000], { mulaiH: 42, batasH: 30, jumlahTim: 4 }),
  buat(11, 'liga-esport-kampus', 'Liga E-sport Kampus', 'E-sport', B, 'Aula Kampus Teknologi, Bandung', 150000, [6000000, 3500000, 1500000], { mulaiH: 24, batasH: 16, jumlahTim: 7 }),
  buat(12, 'piala-basket-komunitas', 'Piala Basket Komunitas', 'Basket', S, 'Lapangan Basket Taman Kota, Jakarta', 350000, [5000000, 2500000, 1000000], { mulaiH: -45, batasH: -55, selesai: 19 }),
]

export const pendaftaranAwal = () => [
  { kode: 'AK-F7K2QD', turnamenId: 'futsal-antar-tim', namaTim: 'Kilat Futsal', namaManajer: 'Rian Saputra', email: 'rian@contoh.example', hp: '081200000001', jumlahPemain: 10, status: 'Menunggu', waktuH: 0 },
  { kode: 'AK-B3M9XW', turnamenId: 'bulu-tangkis-komunitas', namaTim: 'PB Teratai', namaManajer: 'Dewi Lestari', email: 'dewi@contoh.example', hp: '081200000002', jumlahPemain: 8, status: 'Menunggu', waktuH: 0 },
  { kode: 'AK-V5T4HN', turnamenId: 'piala-voli-persahabatan', namaTim: 'Ombak VC', namaManajer: 'Andi Pratama', email: 'andi@contoh.example', hp: '081200000003', jumlahPemain: 12, status: 'Menunggu', waktuH: -1 },
  { kode: 'AK-E8R6JC', turnamenId: 'liga-esport-kampus', namaTim: 'Nol Delay', namaManajer: 'Sinta Maharani', email: 'sinta@contoh.example', hp: '081200000004', jumlahPemain: 6, status: 'Menunggu', waktuH: -1 },
  { kode: 'AK-P2L8ZG', turnamenId: 'piala-basket-antar-klub', namaTim: 'Titik Tiga', namaManajer: 'Bagas Nugroho', email: 'bagas@contoh.example', hp: '081200000005', jumlahPemain: 12, status: 'Menunggu', waktuH: -2 },
]

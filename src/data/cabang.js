import futsal from '@/assets/banner-futsal.svg'
import basket from '@/assets/banner-basket.svg'
import buluTangkis from '@/assets/banner-bulu-tangkis.svg'
import voli from '@/assets/banner-voli.svg'
import esport from '@/assets/banner-esport.svg'

// ikon: nama kelas Font Awesome. Shuttlecock tidak tersedia di versi gratis,
// jadi SportIcon.vue menggambarnya sendiri.
export const CABANG = {
  Futsal: { ikon: 'fa-futbol', banner: futsal, pemain: [5, 12], skor: 'gol' },
  Basket: { ikon: 'fa-basketball', banner: basket, pemain: [5, 12], skor: 'poin' },
  'Bulu Tangkis': { ikon: null, banner: buluTangkis, pemain: [4, 10], skor: 'partai' },
  Voli: { ikon: 'fa-volleyball', banner: voli, pemain: [6, 14], skor: 'set' },
  'E-sport': { ikon: 'fa-gamepad', banner: esport, pemain: [5, 7], skor: 'gim' },
}

export const DAFTAR_CABANG = Object.keys(CABANG)
export const STATUS = ['Pendaftaran Dibuka', 'Berlangsung', 'Selesai']

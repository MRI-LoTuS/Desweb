<script setup>
import { computed, nextTick, reactive, ref } from 'vue'
import BaseButton from '@/components/BaseButton.vue'
import BaseModal from '@/components/BaseModal.vue'
import FormField from '@/components/FormField.vue'
import { emailSah } from '@/lib/validasi'

const TOPIK = ['Pendaftaran tim', 'Jadwal dan hasil', 'Kerja sama panitia', 'Lainnya']
const KOSONG = { nama: '', email: '', topik: TOPIK[0], pesan: '' }
const KONTAK = [
  { ikon: 'fa-envelope', label: 'Email', isi: 'halo@arenakita.example' },
  { ikon: 'fa-phone', label: 'Telepon', isi: '0812-0000-0000' },
  { ikon: 'fa-clock', label: 'Jam layanan', isi: 'Senin sampai Jumat, 09.00–17.00' },
]
const form = reactive({ ...KOSONG })
const sudahKirim = ref(false)
const terkirim = ref(false)
const elForm = ref(null)

const galat = computed(() => {
  if (!sudahKirim.value) return {}
  const g = {}
  if (!form.nama.trim()) g.nama = 'Nama wajib diisi.'
  if (!emailSah(form.email)) g.email = 'Masukkan alamat email yang valid.'
  if (form.pesan.trim().length < 10) g.pesan = 'Tulis pesan minimal 10 karakter.'
  return g
})

async function kirim() {
  sudahKirim.value = true
  await nextTick()
  const salah = elForm.value.querySelector('[aria-invalid="true"]')
  if (salah) salah.focus()
  else terkirim.value = true
}
function tutup() {
  terkirim.value = false
  sudahKirim.value = false
  Object.assign(form, KOSONG)
}
</script>

<template>
  <main class="wadah py-6 lg:py-16">
    <h1 class="mb-4 text-[28px] leading-[1.1] font-bold lg:mb-6 lg:text-5xl">Kontak</h1>
    <p class="mb-6 max-w-[792px] lg:mb-10">Ada pertanyaan soal turnamen atau pendaftaran? Kirim pesan ke tim ArenaKita.</p>
    <div class="grid items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
      <form ref="elForm" class="grid gap-6 rounded-kartu border border-garis p-5 sm:grid-cols-2 lg:p-8" novalidate @submit.prevent="kirim">
        <FormField v-model="form.nama" label="Nama" placeholder="Masukkan nama" autocomplete="name" :galat="galat.nama" />
        <FormField v-model="form.email" label="Email" jenis="email" placeholder="Masukkan email" autocomplete="email" :galat="galat.email" />
        <FormField v-model="form.topik" label="Topik" jenis="select" class="sm:col-span-2">
          <option v-for="t in TOPIK" :key="t">{{ t }}</option>
        </FormField>
        <FormField v-model="form.pesan" label="Pesan" jenis="textarea" placeholder="Tulis pesanmu" class="sm:col-span-2" :galat="galat.pesan" />
        <BaseButton type="submit" class="sm:col-span-2 sm:justify-self-start">Kirim Pesan</BaseButton>
      </form>
      <ul class="flex flex-col gap-6 rounded-kartu bg-lapangan-tua p-6 text-white">
        <li v-for="k in KONTAK" :key="k.label" class="flex gap-4">
          <span class="grid size-11 shrink-0 place-items-center rounded-lg bg-stabilo text-lg text-lapangan-tua">
            <i class="fa-solid" :class="k.ikon" aria-hidden="true"></i>
          </span>
          <div class="min-w-0">
            <h2 class="font-semibold">{{ k.label }}</h2>
            <p class="break-words">{{ k.isi }}</p>
          </div>
        </li>
      </ul>
    </div>
    <BaseModal v-if="terkirim" judul="Terima Kasih" lebar="max-w-lg" @tutup="tutup">
      <p>Halo {{ form.nama.trim() }}, formulirmu sudah lengkap. Situs ini masih versi demo, jadi pesannya belum dikirim ke server mana pun.</p>
      <template #aksi><BaseButton @click="tutup">Selesai</BaseButton></template>
    </BaseModal>
  </main>
</template>

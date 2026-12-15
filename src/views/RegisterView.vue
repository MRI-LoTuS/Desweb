<script setup>
import { computed, nextTick, reactive, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import BaseButton from '@/components/BaseButton.vue'
import BaseModal from '@/components/BaseModal.vue'
import EmptyState from '@/components/EmptyState.vue'
import FormField from '@/components/FormField.vue'
import TournamentSummary from '@/components/TournamentSummary.vue'
import { CABANG } from '@/data/cabang'
import { bisaDaftar } from '@/lib/jadwal'
import { emailSah, hpSah } from '@/lib/validasi'
import { useArena } from '@/stores/arena'

const route = useRoute()
const { state, cariTurnamen, namaTimTerpakai, kirimPendaftaran } = useArena()

const terbuka = computed(() => state.turnamen.filter(bisaDaftar))
const idAwal = () => (terbuka.value.find((t) => t.id === route.query.turnamen) ?? terbuka.value[0])?.id ?? ''
const isianKosong = () => ({ turnamenId: idAwal(), namaTim: '', namaManajer: '', email: '', hp: '', jumlahPemain: '', setuju: false })
const form = reactive(isianKosong())
watch(() => route.query.turnamen, () => (form.turnamenId = idAwal()))

const turnamen = computed(() => cariTurnamen(form.turnamenId))
const batasPemain = computed(() => (turnamen.value ? CABANG[turnamen.value.cabang].pemain : [1, 20]))

const galat = computed(() => {
  const g = {}
  const [min, maks] = batasPemain.value
  if (!form.namaTim.trim()) g.namaTim = 'Nama tim wajib diisi.'
  else if (namaTimTerpakai(form.turnamenId, form.namaTim)) g.namaTim = 'Nama tim sudah terdaftar di turnamen ini.'
  if (!form.namaManajer.trim()) g.namaManajer = 'Nama manajer wajib diisi.'
  if (!emailSah(form.email)) g.email = 'Masukkan alamat email yang valid.'
  if (!form.hp.trim()) g.hp = 'Nomor HP wajib diisi.'
  else if (!hpSah(form.hp)) g.hp = 'Gunakan nomor HP Indonesia, contoh 081234567890.'
  if (form.jumlahPemain === '') g.jumlahPemain = 'Jumlah pemain wajib diisi.'
  else if (!Number.isInteger(form.jumlahPemain) || form.jumlahPemain < min || form.jumlahPemain > maks)
    g.jumlahPemain = `Jumlah pemain harus ${min} sampai ${maks} orang.`
  if (!form.setuju) g.setuju = 'Setujui syarat dan ketentuan untuk melanjutkan.'
  return g
})

// Pesan galat baru muncul setelah tombol kirim ditekan, lalu hilang sendiri saat isian diperbaiki
const sudahKirim = ref(false)
const tampilGalat = computed(() => (sudahKirim.value ? galat.value : {}))
const adaGalat = computed(() => Object.keys(tampilGalat.value).length > 0)
const elForm = ref(null)
const berhasil = ref(null)

async function kirim() {
  sudahKirim.value = true
  if (adaGalat.value) {
    await nextTick()
    elForm.value.querySelector('[aria-invalid="true"]')?.focus()
    return
  }
  berhasil.value = kirimPendaftaran({
    turnamenId: form.turnamenId,
    namaTim: form.namaTim.trim(),
    namaManajer: form.namaManajer.trim(),
    email: form.email.trim(),
    hp: form.hp.trim(),
    jumlahPemain: form.jumlahPemain,
  })
  sudahKirim.value = false
}

function selesai() {
  berhasil.value = null
  Object.assign(form, isianKosong())
  window.scrollTo({ top: 0 })
}

const ringkasan = computed(() => {
  const b = berhasil.value
  return [
    ['Turnamen', cariTurnamen(b.turnamenId).nama],
    ['Nama Tim', b.namaTim],
    ['Nama Manajer', b.namaManajer],
    ['Email', b.email],
    ['Nomor HP', b.hp],
    ['Jumlah Pemain', b.jumlahPemain],
  ]
})
</script>

<template>
  <main class="wadah py-6 lg:py-16">
    <EmptyState v-if="!terbuka.length" judul="Belum ada pendaftaran yang dibuka" ikon="fa-clipboard-list">
      <BaseButton :to="{ name: 'turnamen' }">Lihat Daftar Turnamen</BaseButton>
    </EmptyState>

    <div v-else class="mx-auto max-w-[894px]">
      <h1 class="mb-4 text-[28px] leading-[1.1] font-bold lg:text-5xl">Pendaftaran Tim</h1>
      <p class="mb-6 lg:mb-8">Lengkapi data timmu untuk mengikuti turnamen pilihan.</p>

      <div class="grid items-start gap-6 lg:grid-cols-[minmax(0,588fr)_minmax(0,282fr)]">
        <form ref="elForm" class="flex min-w-0 flex-col gap-6" novalidate @submit.prevent="kirim">
          <p v-if="adaGalat" role="alert" class="rounded-lg border border-galat bg-[#fde8e6] p-4 font-semibold text-galat">
            Periksa kembali data pendaftaran.
          </p>
          <FormField v-model="form.turnamenId" label="Pilih Turnamen" jenis="select">
            <option v-for="t in terbuka" :key="t.id" :value="t.id">{{ t.nama }}</option>
          </FormField>
          <TournamentSummary v-if="turnamen" :turnamen="turnamen" dengan-nama class="lg:hidden" />
          <FormField v-model="form.namaTim" label="Nama Tim" placeholder="Masukkan nama tim" autocomplete="off" maxlength="40" :galat="tampilGalat.namaTim" />
          <FormField v-model="form.namaManajer" label="Nama Manajer" placeholder="Masukkan nama manajer" autocomplete="name" maxlength="60" :galat="tampilGalat.namaManajer" />
          <FormField v-model="form.email" label="Email" jenis="email" placeholder="Masukkan email" autocomplete="email" :galat="tampilGalat.email" />
          <FormField v-model="form.hp" label="Nomor HP" jenis="tel" placeholder="Masukkan nomor HP" autocomplete="tel" :galat="tampilGalat.hp" />
          <FormField
            v-model="form.jumlahPemain"
            label="Jumlah Pemain"
            jenis="number"
            placeholder="Jumlah pemain"
            inputmode="numeric"
            :min="batasPemain[0]"
            :max="batasPemain[1]"
            :bantuan="`${batasPemain[0]} sampai ${batasPemain[1]} orang untuk ${turnamen?.cabang}.`"
            :galat="tampilGalat.jumlahPemain"
          />
          <div>
            <label class="flex min-h-11 cursor-pointer items-center gap-4">
              <input
                v-model="form.setuju"
                type="checkbox"
                class="size-6 shrink-0 accent-lapangan"
                :aria-invalid="tampilGalat.setuju ? 'true' : undefined"
                :aria-describedby="tampilGalat.setuju ? 'galat-setuju' : undefined"
              />
              Saya menyetujui syarat dan ketentuan
            </label>
            <p v-if="tampilGalat.setuju" id="galat-setuju" class="mt-1 text-galat">
              <i class="fa-solid fa-circle-exclamation mr-1" aria-hidden="true"></i>{{ tampilGalat.setuju }}
            </p>
            <RouterLink
              v-if="turnamen"
              :to="{ name: 'detail', params: { id: turnamen.id } }"
              target="_blank"
              class="inline-block py-2 text-lapangan underline"
            >
              Baca syarat dan ketentuan
            </RouterLink>
          </div>
          <BaseButton type="submit">Kirim Pendaftaran</BaseButton>
        </form>
        <TournamentSummary v-if="turnamen" :turnamen="turnamen" dengan-nama class="max-lg:hidden" />
      </div>
    </div>

    <BaseModal v-if="berhasil" judul="Pendaftaran Berhasil" @tutup="selesai">
      <p class="mb-6">Pendaftaran timmu telah dikirim. Tunggu verifikasi panitia.</p>
      <div class="mb-6 rounded-lg bg-stabilo p-6 text-center text-lapangan-tua">
        <p class="mb-2 font-semibold">Kode Pendaftaran</p>
        <p class="text-[28px] leading-tight font-bold">{{ berhasil.kode }}</p>
      </div>
      <h3 class="mb-4 text-xl font-semibold">Ringkasan Pendaftaran</h3>
      <dl class="overflow-hidden rounded-lg border border-garis">
        <div v-for="[k, v] in ringkasan" :key="k" class="flex gap-4 border-t border-garis px-4 py-2 first:border-0 sm:gap-6">
          <dt class="w-28 shrink-0 sm:w-[152px]">{{ k }}</dt>
          <dd class="min-w-0 flex-1 font-semibold break-words">{{ v }}</dd>
        </div>
      </dl>
      <template #aksi>
        <BaseButton varian="outline" @click="selesai">Tutup</BaseButton>
        <BaseButton @click="selesai">Selesai</BaseButton>
      </template>
    </BaseModal>
  </main>
</template>

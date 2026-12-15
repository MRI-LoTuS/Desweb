<script setup>
import { reactive, ref } from 'vue'
import BaseButton from '@/components/BaseButton.vue'
import BaseModal from '@/components/BaseModal.vue'
import FormField from '@/components/FormField.vue'
import { DAFTAR_CABANG, STATUS } from '@/data/cabang'
import { keInput } from '@/lib/format'
import { batasDaftar, tanggalMulai } from '@/lib/jadwal'

const props = defineProps({ turnamen: { type: Object, default: null } })
const emit = defineEmits(['tutup', 'simpan'])
const t = props.turnamen

const form = reactive({
  nama: t?.nama ?? '',
  cabang: t?.cabang ?? 'Futsal',
  status: t?.status ?? STATUS[0],
  lokasi: t?.lokasi ?? '',
  mulai: t ? keInput(tanggalMulai(t)) : '',
  batas: t ? keInput(batasDaftar(t)) : '',
  biaya: t?.biaya ?? '',
})
const galat = ref({})

function kirim() {
  const g = {}
  if (!form.nama.trim()) g.nama = 'Nama turnamen wajib diisi.'
  if (!form.lokasi.trim()) g.lokasi = 'Lokasi wajib diisi.'
  if (!form.mulai) g.mulai = 'Pilih tanggal mulai.'
  if (!form.batas) g.batas = 'Pilih batas pendaftaran.'
  else if (form.mulai && form.batas >= form.mulai) g.batas = 'Batas pendaftaran harus sebelum tanggal mulai.'
  if (form.biaya === '' || form.biaya < 0) g.biaya = 'Isi biaya, 0 jika gratis.'
  galat.value = g
  if (Object.keys(g).length) return
  emit('simpan', {
    ...form,
    nama: form.nama.trim(),
    lokasi: form.lokasi.trim(),
    hadiah: t?.hadiah ?? [3000000, 2000000, 1000000],
  })
}
</script>

<template>
  <BaseModal :judul="t ? 'Edit Turnamen' : 'Tambah Turnamen'" @tutup="$emit('tutup')">
    <form id="form-turnamen" class="grid gap-5 sm:grid-cols-2" novalidate @submit.prevent="kirim">
      <FormField v-model="form.nama" label="Nama Turnamen" :galat="galat.nama" class="sm:col-span-2" placeholder="Masukkan nama turnamen" />
      <FormField v-model="form.cabang" label="Cabang Olahraga" jenis="select" :disabled="Boolean(t)">
        <option v-for="c in DAFTAR_CABANG" :key="c">{{ c }}</option>
      </FormField>
      <FormField v-model="form.status" label="Status" jenis="select">
        <option v-for="s in STATUS" :key="s">{{ s }}</option>
      </FormField>
      <FormField v-model="form.lokasi" label="Lokasi" :galat="galat.lokasi" placeholder="Nama tempat, kota" />
      <FormField v-model="form.biaya" label="Biaya per Tim (Rp)" jenis="number" min="0" step="50000" :galat="galat.biaya" />
      <FormField v-model="form.batas" label="Batas Pendaftaran" jenis="date" :galat="galat.batas" />
      <FormField v-model="form.mulai" label="Tanggal Mulai" jenis="date" :galat="galat.mulai" />
    </form>
    <template #aksi>
      <BaseButton varian="outline" @click="$emit('tutup')">Batal</BaseButton>
      <BaseButton type="submit" form="form-turnamen">Simpan</BaseButton>
    </template>
  </BaseModal>
</template>

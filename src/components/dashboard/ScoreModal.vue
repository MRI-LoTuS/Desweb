<script setup>
import { reactive, ref } from 'vue'
import BaseButton from '@/components/BaseButton.vue'
import BaseModal from '@/components/BaseModal.vue'
import FormField from '@/components/FormField.vue'
import { CABANG } from '@/data/cabang'

const props = defineProps({ laga: { type: Object, required: true } })
const emit = defineEmits(['tutup', 'simpan'])
const skor = reactive({ a: props.laga.skor?.[0] ?? '', b: props.laga.skor?.[1] ?? '' })
const galat = ref('')

// Hanya futsal yang mengenal hasil seri, dan hanya di fase grup
const bolehSeri = props.laga.cabang === 'Futsal' && props.laga.babak === 'Fase Grup'

function kirim() {
  const nilai = [skor.a, skor.b]
  if (nilai.some((n) => n === '' || !Number.isInteger(n) || n < 0)) galat.value = 'Isi kedua skor dengan angka 0 atau lebih.'
  else if (nilai[0] === nilai[1] && !bolehSeri) galat.value = 'Pertandingan ini harus punya pemenang, skor tidak boleh sama.'
  else emit('simpan', nilai)
}
</script>

<template>
  <BaseModal judul="Input Skor" lebar="max-w-lg" @tutup="$emit('tutup')">
    <form id="form-skor" class="flex flex-col gap-4" novalidate @submit.prevent="kirim">
      <p>{{ laga.turnamen }} · {{ laga.babak }}</p>
      <div class="grid grid-cols-2 items-end gap-4">
        <FormField v-model="skor.a" :label="laga.a" jenis="number" min="0" inputmode="numeric" />
        <FormField v-model="skor.b" :label="laga.b" jenis="number" min="0" inputmode="numeric" />
      </div>
      <p class="text-redup">Skor dihitung dalam {{ CABANG[laga.cabang].skor }}.</p>
      <p v-if="galat" role="alert" class="text-galat">{{ galat }}</p>
    </form>
    <template #aksi>
      <BaseButton varian="outline" @click="$emit('tutup')">Batal</BaseButton>
      <BaseButton type="submit" form="form-skor">Simpan Skor</BaseButton>
    </template>
  </BaseModal>
</template>

<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

const props = defineProps({
  to: { type: [String, Object], default: null },
  varian: { type: String, default: 'utama' }, // utama | outline | stabilo | bahaya
  ukuran: { type: String, default: 'besar' }, // besar | kecil
  type: { type: String, default: 'button' },
})

const VARIAN = {
  utama: 'bg-lapangan text-white hover:bg-lapangan-tua',
  outline: 'border border-garis bg-white text-tinta hover:border-lapangan hover:text-lapangan',
  stabilo: 'bg-stabilo text-lapangan-tua hover:bg-white',
  bahaya: 'bg-galat text-white hover:bg-red-900',
}
const kelas = computed(() => [
  'inline-flex items-center justify-center gap-2 rounded-lg text-center font-semibold transition-colors',
  'disabled:cursor-not-allowed disabled:border-transparent disabled:bg-garis disabled:text-redup',
  props.ukuran === 'besar' ? 'min-h-[51px] px-6 py-3' : 'min-h-11 px-4 py-2 lg:min-h-10',
  VARIAN[props.varian],
])
</script>

<template>
  <RouterLink v-if="to" :to="to" :class="kelas"><slot /></RouterLink>
  <button v-else :type="type" :class="kelas"><slot /></button>
</template>

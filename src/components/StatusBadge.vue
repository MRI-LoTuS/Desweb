<script setup>
defineProps({ teks: { type: String, required: true }, kecil: Boolean })

const HIJAU = 'border-lapangan/30 bg-[#dff3e6] text-lapangan-tua'
const KUNING = 'border-[#e0a100]/50 bg-[#fff1c7] text-[#5c4000]'
const WARNA = {
  'Pendaftaran Dibuka': HIJAU,
  Diterima: HIJAU,
  Berlangsung: KUNING,
  Menunggu: KUNING,
  Ditolak: 'border-galat/30 bg-[#fde8e6] text-galat',
}
</script>

<template>
  <span
    class="inline-flex items-center rounded-full border font-semibold whitespace-nowrap"
    :class="[WARNA[teks] ?? 'border-garis bg-kapur text-tinta', kecil ? 'px-3 py-1 text-sm' : 'px-3 py-1.5 text-sm']"
  >
    {{ teks }}
  </span>
</template>

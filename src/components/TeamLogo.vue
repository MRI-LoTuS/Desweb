<script setup>
import { inisial } from '@/lib/format'

defineProps({ nama: { type: String, required: true }, siap: { type: Boolean, default: true }, besar: Boolean })
</script>

<template>
  <span
    class="grid shrink-0 place-items-center rounded-full font-bold"
    :class="[besar ? 'size-16 text-xl' : 'size-10 text-sm', siap ? 'bg-lapangan-tua text-stabilo' : 'border border-garis bg-kapur text-redup']"
    aria-hidden="true"
  >
    {{ siap ? inisial(nama) : '?' }}
  </span>
</template>

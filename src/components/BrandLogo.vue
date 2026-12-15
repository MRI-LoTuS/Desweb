<script setup>
defineProps({ terang: Boolean })
</script>

<template>
  <span class="flex items-center gap-3 lg:gap-4">
    <span class="grid size-10 shrink-0 place-items-center rounded-lg bg-stabilo text-xl font-extrabold text-lapangan-tua">AK</span>
    <span class="text-xl font-bold lg:text-2xl" :class="terang ? 'text-white' : 'text-tinta'">ArenaKita</span>
  </span>
</template>

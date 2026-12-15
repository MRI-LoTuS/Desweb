<script setup>
defineProps({ judul: { type: String, required: true }, ikon: { type: String, default: 'fa-magnifying-glass' } })
</script>

<template>
  <div class="flex flex-col items-center justify-center gap-6 px-4 py-16 text-center lg:min-h-[400px]">
    <span class="grid size-20 place-items-center rounded-full bg-kapur text-3xl text-lapangan">
      <i class="fa-solid" :class="ikon" aria-hidden="true"></i>
    </span>
    <p class="text-2xl font-bold lg:text-[28px]">{{ judul }}</p>
    <slot />
  </div>
</template>

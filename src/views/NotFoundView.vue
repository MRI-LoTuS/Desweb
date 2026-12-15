<script setup>
import BaseButton from '@/components/BaseButton.vue'
import EmptyState from '@/components/EmptyState.vue'
</script>

<template>
  <main class="wadah">
    <EmptyState judul="Halaman tidak ditemukan" ikon="fa-compass">
      <BaseButton :to="{ name: 'beranda' }">Kembali ke Beranda</BaseButton>
    </EmptyState>
  </main>
</template>

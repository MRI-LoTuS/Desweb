<script setup>
import { computed } from 'vue'
import { CABANG } from '@/data/cabang'

const props = defineProps({ cabang: { type: String, required: true } })
const ikon = computed(() => CABANG[props.cabang]?.ikon)
</script>

<template>
  <i v-if="ikon" class="fa-solid" :class="ikon" aria-hidden="true"></i>
  <!-- Shuttlecock: tidak ada di Font Awesome versi gratis -->
  <svg v-else viewBox="0 0 24 24" class="inline-block size-[1.15em]" fill="currentColor" aria-hidden="true">
    <path d="M8.5 15 3.2 4.4 6.4 5 7.6 2.2 10 4.4 12 1.8 14 4.4 16.4 2.2 17.6 5 20.8 4.4 15.5 15ZM8.5 16.5H15.5V18.5A3.5 3.5 0 0 1 8.5 18.5Z" />
  </svg>
</template>

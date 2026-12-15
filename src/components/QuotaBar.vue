<script setup>
import { computed } from 'vue'

const props = defineProps({
  terisi: { type: Number, required: true },
  total: { type: Number, required: true },
})
const persen = computed(() => Math.min(100, (props.terisi / props.total) * 100))
</script>

<template>
  <div>
    <p class="mb-2">Kuota {{ terisi }}/{{ total }} tim</p>
    <div
      class="h-2 overflow-hidden rounded-full bg-garis"
      role="progressbar"
      aria-label="Kuota terisi"
      :aria-valuenow="terisi"
      aria-valuemin="0"
      :aria-valuemax="total"
    >
      <div class="h-full rounded-full bg-lapangan transition-[width]" :style="{ width: persen + '%' }"></div>
    </div>
  </div>
</template>

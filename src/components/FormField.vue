<script setup>
import { computed, useAttrs, useId } from 'vue'

// Satu komponen untuk semua isian: input, select, dan textarea.
const props = defineProps({
  label: { type: String, required: true },
  galat: { type: String, default: '' },
  bantuan: { type: String, default: '' },
  jenis: { type: String, default: 'text' },
})
defineOptions({ inheritAttrs: false })
const nilai = defineModel({ type: [String, Number], default: '' })
const id = useId()

// class ditempel ke pembungkus, atribut lain (placeholder, min, dsb.) ke elemen isian
const attrs = useAttrs()
const ikut = computed(() => ({
  ...attrs,
  class: undefined,
  id,
  'aria-invalid': props.galat ? 'true' : undefined,
  'aria-describedby': props.galat || props.bantuan ? `${id}-ket` : undefined,
}))
const kelas = computed(() => [
  'w-full rounded-lg bg-white px-4 text-base placeholder:text-redup',
  props.jenis === 'textarea' ? 'min-h-36 py-4' : 'h-14',
  props.galat ? 'border-2 border-galat' : 'border border-garis hover:border-lapangan',
])
</script>

<template>
  <div class="flex min-w-0 flex-col gap-2" :class="$attrs.class">
    <label :for="id" class="font-semibold">{{ label }}</label>
    <div v-if="jenis === 'select'" class="relative">
      <select v-model="nilai" v-bind="ikut" :class="[kelas, 'appearance-none truncate pr-12']"><slot /></select>
      <i class="fa-solid fa-chevron-down pointer-events-none absolute top-1/2 right-4 -translate-y-1/2" aria-hidden="true"></i>
    </div>
    <textarea v-else-if="jenis === 'textarea'" v-model="nilai" v-bind="ikut" :class="kelas"></textarea>
    <input v-else v-model="nilai" :type="jenis" v-bind="ikut" :class="kelas" />
    <p v-if="galat || bantuan" :id="`${id}-ket`" :class="galat ? 'text-galat' : 'text-redup'">
      <i v-if="galat" class="fa-solid fa-circle-exclamation mr-1" aria-hidden="true"></i>{{ galat || bantuan }}
    </p>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref, useId } from 'vue'

// Modal berbasis <dialog>: fokus terkunci di dalam dan tombol Esc berfungsi bawaan browser.
defineProps({
  judul: { type: String, required: true },
  lebar: { type: String, default: 'max-w-[688px]' },
})
const emit = defineEmits(['tutup'])
const dialog = ref(null)
const id = useId()

onMounted(() => {
  dialog.value.showModal()
  document.documentElement.style.overflow = 'hidden'
})
onBeforeUnmount(() => {
  document.documentElement.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <dialog
      ref="dialog"
      :aria-labelledby="id"
      class="mx-auto mt-auto mb-0 max-h-[92dvh] w-full overflow-y-auto rounded-t-2xl bg-white text-tinta sm:my-auto sm:w-[calc(100%-48px)] sm:rounded-2xl"
      :class="lebar"
      @cancel.prevent="emit('tutup')"
      @click.self="emit('tutup')"
    >
      <div class="p-5 sm:p-8">
        <div class="mb-6 flex items-center justify-between gap-4 border-b border-garis pb-4 sm:pb-6">
          <h2 :id="id" class="text-xl font-bold sm:text-[28px] sm:leading-tight">{{ judul }}</h2>
          <button
            type="button"
            class="grid size-11 shrink-0 place-items-center rounded-lg border border-garis hover:border-lapangan hover:text-lapangan"
            aria-label="Tutup"
            @click="emit('tutup')"
          >
            <i class="fa-solid fa-xmark text-lg" aria-hidden="true"></i>
          </button>
        </div>
        <slot />
        <div v-if="$slots.aksi" class="mt-6 flex flex-col-reverse gap-3 border-t border-garis pt-6 sm:flex-row sm:justify-end sm:gap-4">
          <slot name="aksi" />
        </div>
      </div>
    </dialog>
  </Teleport>
</template>

<script setup>
import { computed, nextTick, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import BaseButton from '@/components/BaseButton.vue'
import FormField from '@/components/FormField.vue'
import { emailSah } from '@/lib/validasi'
import { useArena } from '@/stores/arena'

const router = useRouter()
const { masuk } = useArena()
const form = reactive({ email: '', sandi: '' })
const sudahKirim = ref(false)
const elForm = ref(null)

const galat = computed(() => {
  if (!sudahKirim.value) return {}
  const g = {}
  if (!emailSah(form.email)) g.email = 'Masukkan alamat email yang valid.'
  if (form.sandi.length < 6) g.sandi = 'Kata sandi minimal 6 karakter.'
  return g
})

async function kirim() {
  sudahKirim.value = true
  await nextTick()
  const salah = elForm.value.querySelector('[aria-invalid="true"]')
  if (salah) return salah.focus()
  masuk(form.email.trim())
  router.push({ name: 'dashboard' })
}
</script>

<template>
  <main class="wadah flex items-center justify-center py-6 lg:py-16">
    <div class="w-full max-w-[588px] rounded-kartu border border-garis p-5 sm:p-10">
      <h1 class="mb-4 text-[28px] leading-[1.1] font-bold lg:text-5xl">Login Panitia</h1>
      <p class="mb-6 lg:mb-8">Masuk untuk mengelola turnamen Anda.</p>
      <form ref="elForm" class="flex flex-col gap-6" novalidate @submit.prevent="kirim">
        <FormField v-model="form.email" label="Email" jenis="email" placeholder="Masukkan email" autocomplete="off" :galat="galat.email" />
        <FormField v-model="form.sandi" label="Kata Sandi" jenis="password" placeholder="••••••••" autocomplete="off" :galat="galat.sandi" />
        <BaseButton type="submit">Masuk</BaseButton>
      </form>
      <p class="mt-6 rounded-lg bg-kapur p-4">
        <i class="fa-solid fa-circle-info mr-1 text-lapangan" aria-hidden="true"></i>
        Versi demo: isi email apa saja dan kata sandi minimal 6 karakter. Jangan pakai kata sandi aslimu.
      </p>
    </div>
  </main>
</template>

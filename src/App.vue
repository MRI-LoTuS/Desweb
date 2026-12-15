<script setup>
import { computed } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
import BottomNav from '@/components/BottomNav.vue'

const route = useRoute()
const polos = computed(() => Boolean(route.meta.polos))
</script>

<template>
  <div class="flex min-h-dvh flex-col">
    <AppHeader v-if="!polos" />
    <RouterView v-slot="{ Component }">
      <Transition name="halaman" mode="out-in">
        <component :is="Component" :key="route.path" class="grow" />
      </Transition>
    </RouterView>
    <AppFooter v-if="!polos" />
    <BottomNav v-if="!polos" />
  </div>
</template>

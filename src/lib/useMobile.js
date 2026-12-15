import { onBeforeUnmount, ref } from 'vue'

// Batasnya sama dengan breakpoint lg Tailwind (1024px)
export function useMobile() {
  const mq = window.matchMedia('(width < 64rem)')
  const mobile = ref(mq.matches)
  const ubah = (e) => (mobile.value = e.matches)
  mq.addEventListener('change', ubah)
  onBeforeUnmount(() => mq.removeEventListener('change', ubah))
  return mobile
}

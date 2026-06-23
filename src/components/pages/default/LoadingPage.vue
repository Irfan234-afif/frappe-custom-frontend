<template>
  <div class="min-h-screen flex items-center justify-center bg-primary-dark w-full">
    <div class="flex flex-col items-center">
      <svg
        class="animate-spin h-10 w-10 text-white mb-4"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
      </svg>
      <div class="text-base font-semibold text-white mb-1">Loading...</div>
      <div class="text-sm text-white/60">Please wait.</div>
    </div>
  </div>
</template>

<script setup>
import { watch } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '../../lib/auth'

const router = useRouter()
const { state, userHomePage } = useAuth()

watch(() => state.isFetchingUser, (newValue, oldValue) => {
  if (oldValue === true && newValue === false) {
    const redirect = router.currentRoute.value.query.redirect
    router.replace(redirect || userHomePage())
  }
})
</script>

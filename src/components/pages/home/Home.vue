<script setup lang="ts">
import { useAuth } from '@/components/lib/auth'

const { state, logout } = useAuth()
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <header class="border-b px-6 py-4 flex items-center justify-between">
      <h1 class="font-semibold text-lg">Home</h1>
      <button
        @click="logout"
        class="text-sm text-gray-500 hover:text-gray-900 transition-colors cursor-pointer"
      >
        Logout
      </button>
    </header>

    <main class="flex-1 flex items-center justify-center p-6">
      <div class="text-center space-y-2">
        <p class="text-gray-500 text-sm">Logged in as</p>
        <p class="font-semibold text-lg">{{ state.user?.full_name || state.user?.username }}</p>
        <p class="text-gray-400 text-xs">{{ state.roles.join(', ') }}</p>
      </div>
    </main>
  </div>
</template>

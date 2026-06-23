<template>
  <!-- Replace with your company logo -->
  <div :class="props.class" class="flex items-center justify-center">
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-10 h-10">
      <rect width="40" height="40" rx="8" fill="currentColor" opacity="0.2"/>
      <path d="M20 10L30 28H10L20 10Z" fill="currentColor"/>
    </svg>
  </div>
</template>

<script setup lang="ts">
interface Props {
  class?: string
}
const props = defineProps<Props>()
</script>

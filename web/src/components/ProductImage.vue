<template>
<div>
<img
    v-if="url && !imageFailed"
    :src="url"
    class="aspect-square w-full rounded-lg object-contain"
    @error="imageFailed = true"
/>
  <div
    v-else
    class="flex aspect-square w-full items-center justify-center rounded-lg bg-subtle text-center text-small text-ink-muted"
  >
      Sin imagen
  </div>
</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const { url } = defineProps < {
  url?: string | null
}>()

const imageFailed = ref(false)


</script>

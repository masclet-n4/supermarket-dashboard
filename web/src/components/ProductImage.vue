<template>
<div>
<img
    v-if="url && !imageFailed"
    :src="url"
    class="aspect-square w-full rounded-lg object-contain"
    :class="{ 'md:aspect-[16/9]': desktopWide }"
    @error="imageFailed = true"
/>
  <div
    v-else
    class="flex aspect-square w-full items-center justify-center rounded-lg bg-subtle text-center text-small text-ink-muted"
    :class="{ 'md:aspect-[16/9]': desktopWide }"
  >
      Sin imagen
  </div>
</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const props = withDefaults(defineProps < {
  url?: string | null
  desktopWide?: boolean
}>(), { desktopWide: false })
const { url, desktopWide } = props

const imageFailed = ref(false)


</script>

<template>
<div class="rounded-lg border border-line bg-surface p-4 transition-shadow hover:shadow-sm">
  <ProductCardContent :product="product" desktop-card />
</div>
</template>

<script setup lang="ts">
import ProductCardContent from './ProductCardContent.vue';

const { product } = defineProps < {
  product: any
} > ()


</script>

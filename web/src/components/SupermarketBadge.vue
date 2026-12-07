<template>
<div class="inline-flex max-w-full items-center gap-1 rounded-md bg-store-bg p-1 text-over text-store">
    <div class="rounded bg-store px-1 font-bold text-white"> {{supermarketName?.substring(0,1)}} </div>
    <div> {{supermarketName}} </div>
</div>
</template>

<script setup lang="ts">
const {supermarketName} = defineProps < {
supermarketName: string
}>()


</script>

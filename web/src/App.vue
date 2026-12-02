<template>
<NavBar />
  <main class="px-4 pt-12 pb-20 md:p-8">
      <RouterView />
  </main>
</template>

<script setup lang="ts">
import NavBar from './components/NavBar.vue'
</script>

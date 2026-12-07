<template>
<NavBar />
  <main class="mx-auto w-full max-w-7xl px-4 pt-16 pb-24 sm:px-6 md:px-8 md:pt-8 md:pb-10">
      <RouterView />
  </main>
</template>

<script setup lang="ts">
import NavBar from './components/NavBar.vue'
</script>

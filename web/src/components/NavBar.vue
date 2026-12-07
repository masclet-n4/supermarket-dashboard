<template>
<div class="fixed inset-x-0 top-0 z-50 flex h-14 items-center border-b border-line bg-surface md:hidden">
    <div class="flex items-center gap-3 px-4">
        <img :src="logo" alt="Logo" class="size-8" />
        <div class="font-bold">Supermarket Tracker</div>
    </div>
</div>
<div class="fixed inset-x-0 bottom-0 z-50 flex w-full items-center border-t border-line bg-surface p-2 md:static md:border-t-0 md:border-b md:p-0">
  <div class="mx-auto grid w-full items-center md:max-w-7xl md:grid-cols-[1fr_auto_1fr] md:px-8 md:py-3">
    <div class="hidden items-center gap-3 font-semibold md:flex">
        <img :src="logo" alt="Logo" class="size-9" />
        <span class="text-h4 text-ink">Supermarket Tracker</span>
    </div>

    <nav class="relative grid w-full grid-cols-3 items-center md:w-auto md:grid-cols-3 md:gap-1 md:rounded-full md:border md:border-line md:bg-subtle md:p-1">
        <div
          aria-hidden="true"
          :class="` ${current === -1 ? 'hidden' : ''} absolute inset-y-0 left-0 flex w-1/3 transition-transform duration-300 md:hidden`"
          :style="{ transform: `translateX(${current * 100}%)` }"
        >
          <div class="m-1 flex-1 rounded bg-accent-subtle"></div>
        </div>

        <RouterLink to="/"
        :class="current === 0 ? 'font-semibold text-accent md:bg-surface md:shadow-sm' : 'text-secondary md:text-ink-2 md:hover:text-ink'"
        class="relative z-10 flex flex-col items-center justify-center gap-1 px-2 py-2 text-small md:flex-row md:gap-2 md:rounded-full md:px-5 md:py-2 md:text-body"
>
            <svg class="md:hidden" width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
              <path transform="matrix(1 0 0 1 2.75 3.44)" d="M0 6.87L8.25 0L16.5 6.87L16.5 15.81L11 15.81L11 10.31L5.5 10.31L5.5 15.81L0 15.81L0 6.87Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            Inicio
        </RouterLink>

        <RouterLink to="/tendencias"
        :class="current === 1 ? 'font-semibold text-accent md:bg-surface md:shadow-sm' : 'text-secondary md:text-ink-2 md:hover:text-ink'"
        class="relative z-10 flex flex-col items-center justify-center gap-1 px-2 py-2 text-small md:flex-row md:gap-2 md:rounded-full md:px-5 md:py-2 md:text-body"
>
            <svg class="md:hidden" width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
              <path transform="matrix(1 0 0 1 2.06 6.19)" d="M0 10.31L5.5 4.81L9.63 8.25L17.19 0M12.38 0L17.19 0L17.19 4.81" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            Tendencias
        </RouterLink>

        <RouterLink to="/productos"
        :class="current === 2 ? 'font-semibold text-accent md:bg-surface md:shadow-sm' : 'text-secondary md:text-ink-2 md:hover:text-ink'"
        class="relative z-10 flex flex-col items-center justify-center gap-1 px-2 py-2 text-small md:flex-row md:gap-2 md:rounded-full md:px-5 md:py-2 md:text-body"
>
            <svg class="md:hidden" width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
              <path transform="matrix(1 0 0 1 2.75 5.5)" d="M4.81 0L16.5 0M4.81 5.5L16.5 5.5M4.81 11L16.5 11M0 0L0.69 0M0 5.5L0.69 5.5M0 11L0.69 11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            Productos
        </RouterLink>
    </nav>

    <div class="hidden md:block"></div>
  </div>
</div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import logo from '../assets/logo.svg'

const route = useRoute()
const paths = ['/', '/tendencias', '/productos']
const current = computed(() => paths.indexOf(route.path))
</script>

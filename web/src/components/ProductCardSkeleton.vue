<template>
  <div class="animate-pulse motion-reduce:animate-none rounded-lg border border-line bg-surface p-4 md:h-full" aria-hidden="true">
    <div class="flex w-full items-center gap-2 md:flex-col md:items-stretch md:gap-4">
      <div class="w-1/5 shrink-0 self-center md:w-full">
        <div class="aspect-square rounded-md bg-skeleton md:aspect-[16/9]"></div>
      </div>
      <div class="min-w-0 flex-1 space-y-2 md:w-full">
        <div class="h-3 w-1/3 rounded bg-skeleton"></div>
        <div class="h-4 w-4/5 rounded bg-skeleton"></div>
        <div class="h-3 w-2/3 rounded bg-skeleton"></div>
        <div class="h-4 w-1/2 rounded bg-skeleton"></div>
      </div>
      <div class="flex w-1/5 shrink-0 flex-col space-y-2 md:w-full md:flex-row md:justify-between">
        <div class="h-4 rounded bg-skeleton"></div>
        <div class="h-3 rounded bg-skeleton"></div>
      </div>
    </div>
  </div>
</template>

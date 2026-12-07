<script setup lang="ts">
import ButtonGroup from '../components/ButtonGroup.vue';
import {ref} from 'vue'
import FilterModal from '../components/FilterModal.vue';
import { useTrends } from '../api/useTrends';
import ProductCard from '../components/ProductCard.vue';
import ProductCardSkeleton from '../components/ProductCardSkeleton.vue';
import FilterIcon from '../assets/FilterIcon.svg'
import { DEFAULT_TREND_TAB, TREND_TAB_OPTIONS, type TrendFilters, type TrendTab } from '../enums/trends';

const {filters, trendList, pagination, getTrendsData, loading} = useTrends()
const selectedTab = ref<TrendTab>(DEFAULT_TREND_TAB)
const showFilterModal = ref(false)

function handleTabChange(index: number) {
  selectedTab.value = TREND_TAB_OPTIONS[index]
  void getTrendsData(filters.value, selectedTab.value)
}

function handleFiltersChange(newFilters: TrendFilters) {
  void getTrendsData(newFilters, selectedTab.value)
}

function goToPage(page: number) {
  if (page >= 1 && page <= pagination.value.totalPages && page !== pagination.value.page) {
    void getTrendsData(filters.value, selectedTab.value, page)
  }
}
</script>

<template>
    <div class="p-2 flex flex-col gap-2">
        <div class="text-h1 font-bold">Tendencias</div>
        <div class="relative flex w-full max-w-md rounded-md bg-subtle p-1">
         <ButtonGroup
            :currentOption="selectedTab"
              :optionsList="TREND_TAB_OPTIONS"
              @onChangeOption="handleTabChange"
         />
        </div>
        <button
          type="button"
          class="inline-flex min-h-11 w-full items-center gap-2 rounded-md border border-line bg-surface px-3 py-2 text-left text-small font-semibold text-ink transition hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          aria-label="Cambiar filtros de tendencias"
          @click="showFilterModal = true"
        >
            <img :src="FilterIcon" alt="" class="size-4 shrink-0" />
            <span class="truncate">{{filters.period}} · {{filters.metric}} · {{filters.supermarket}}</span>
        </button>
        <div class="flex flex-col gap-2" :aria-busy="loading">
            <template v-if="loading && trendList.length === 0">
                <ProductCardSkeleton v-for="n in 6" :key="n" />
            </template>
            <ProductCard v-else v-for="(product, i) in trendList" :key='`${product.id}-${i}`' :product="product"/>
        </div>
        <nav v-if="pagination.totalPages > 1" aria-label="Paginación de tendencias" class="flex items-center justify-center gap-2 pt-2">
            <button
              type="button"
              aria-label="Página anterior"
              class="h-11 w-12 rounded-md border border-line bg-surface text-ink transition hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-not-allowed disabled:opacity-40"
              :disabled="pagination.page <= 1"
              @click="goToPage(pagination.page - 1)"
            >←</button>
            <span class="min-w-24 px-2 text-center text-small text-ink-muted" aria-live="polite">
              Página {{ pagination.page }} de {{ pagination.totalPages }}
            </span>
            <button
              type="button"
              aria-label="Página siguiente"
              class="h-11 w-12 rounded-md border border-line bg-surface text-ink transition hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-not-allowed disabled:opacity-40"
              :disabled="pagination.page >= pagination.totalPages"
              @click="goToPage(pagination.page + 1)"
            >→</button>
        </nav>
    </div>
    <FilterModal
      :open="showFilterModal"
      @close="showFilterModal = false"
      @onChangeFilters="handleFiltersChange"
    />
</template>

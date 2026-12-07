<script setup lang="ts">
import ButtonGroup from '../components/ButtonGroup.vue';
import { computed, ref } from 'vue'
import FilterModal from '../components/FilterModal.vue';
import { useTrends } from '../api/useTrends';
import ProductCard from '../components/ProductCard.vue';
import ProductCardSkeleton from '../components/ProductCardSkeleton.vue';
import FilterIcon from '../assets/FilterIcon.svg'
import {
  DEFAULT_TREND_FILTERS,
  DEFAULT_TREND_TAB,
  TREND_METRIC_OPTIONS,
  TREND_PERIOD_OPTIONS,
  TREND_SUPERMARKET_OPTIONS,
  TREND_TAB_OPTIONS,
  type TrendFilters,
  type TrendTab,
} from '../enums/trends';

const {filters, trendList, pagination, getTrendsData, loading, perPage} = useTrends()
const selectedTab = ref<TrendTab>(DEFAULT_TREND_TAB)
const desktopFilters = ref<TrendFilters>({ ...DEFAULT_TREND_FILTERS })
const showFilterModal = ref(false)
const desktopFiltersChanged = computed(() =>
  desktopFilters.value.period !== filters.value.period ||
  desktopFilters.value.metric !== filters.value.metric ||
  desktopFilters.value.supermarket !== filters.value.supermarket,
)

function handleTabChange(index: number) {
  selectedTab.value = TREND_TAB_OPTIONS[index]
  void getTrendsData(filters.value, selectedTab.value)
}

function handleFiltersChange(newFilters: TrendFilters) {
  desktopFilters.value = { ...newFilters }
  void getTrendsData(newFilters, selectedTab.value)
}

function applyDesktopFilters() {
  handleFiltersChange(desktopFilters.value)
}

function setDesktopPeriod(index: number) {
  desktopFilters.value = { ...desktopFilters.value, period: TREND_PERIOD_OPTIONS[index] }
}

function setDesktopMetric(index: number) {
  desktopFilters.value = { ...desktopFilters.value, metric: TREND_METRIC_OPTIONS[index] }
}

function setDesktopSupermarket(index: number) {
  desktopFilters.value = { ...desktopFilters.value, supermarket: TREND_SUPERMARKET_OPTIONS[index] }
}

function goToPage(page: number) {
  if (page >= 1 && page <= pagination.value.totalPages && page !== pagination.value.page) {
    void getTrendsData(filters.value, selectedTab.value, page)
  }
}
</script>

<template>
    <div class="flex flex-col gap-4 p-2 md:gap-6">
      <header class="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div class="text-h1 font-bold">Tendencias</div>
        <div class="flex flex-col gap-3 md:flex-row md:items-center">
        <div class="relative flex w-full max-w-md rounded-md bg-subtle p-1 md:w-auto">
         <ButtonGroup
            :currentOption="selectedTab"
              :optionsList="TREND_TAB_OPTIONS"
              @onChangeOption="handleTabChange"
         />
        </div>
        <button
          type="button"
          class="inline-flex min-h-11 w-full items-center gap-2 rounded-md border border-line bg-surface px-3 py-2 text-left text-small font-semibold text-ink transition hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:hidden"
          aria-label="Cambiar filtros de tendencias"
          @click="showFilterModal = true"
        >
            <img :src="FilterIcon" alt="" class="size-4 shrink-0" />
            <span class="truncate">{{filters.period}} · {{filters.metric}} · {{filters.supermarket}}</span>
        </button>
        </div>
      </header>
      <section class="hidden items-end gap-4 rounded-lg border border-line bg-surface p-4 md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_auto]">
        <div class="flex min-w-0 flex-col gap-2 text-meta font-semibold text-ink-muted">
          <span class="text-small">Periodo</span>
          <div class="relative flex rounded-md bg-subtle p-1 text-ink">
            <ButtonGroup :currentOption="desktopFilters.period" :optionsList="TREND_PERIOD_OPTIONS" @onChangeOption="setDesktopPeriod" />
          </div>
        </div>
        <div class="flex min-w-0 flex-col gap-2 text-meta font-semibold text-ink-muted">
          <span class="text-small">Variación en</span>
          <div class="relative flex rounded-md bg-subtle p-1 text-ink">
            <ButtonGroup :currentOption="desktopFilters.metric" :optionsList="TREND_METRIC_OPTIONS" @onChangeOption="setDesktopMetric" />
          </div>
        </div>
        <div class="flex min-w-0 flex-col gap-2 text-meta font-semibold text-ink-muted">
          <span class="text-small">Tienda</span>
          <div class="relative flex rounded-md bg-subtle p-1 text-ink">
            <ButtonGroup :currentOption="desktopFilters.supermarket" :optionsList="TREND_SUPERMARKET_OPTIONS" @onChangeOption="setDesktopSupermarket" />
          </div>
        </div>
        <button type="button" class="min-h-11 rounded-md bg-accent px-4 text-body font-semibold text-white transition hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-not-allowed disabled:opacity-50" :disabled="!desktopFiltersChanged" @click="applyDesktopFilters">
          Aplicar
        </button>
      </section>
        <div class="grid gap-3 md:grid-cols-2 xl:grid-cols-3" :aria-busy="loading">
            <template v-if="loading && trendList.length === 0">
                <ProductCardSkeleton v-for="n in perPage" :key="n" />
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
      :filters="filters"
      @close="showFilterModal = false"
      @onChangeFilters="handleFiltersChange"
    />
</template>

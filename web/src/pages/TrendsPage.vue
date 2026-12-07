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
        <div class="relative flex w-4/6 rounded bg-gray-100">
         <ButtonGroup
            :currentOption="selectedTab"
              :optionsList="TREND_TAB_OPTIONS"
              @onChangeOption="handleTabChange"
         />
        </div>
        <div class="flex w-4/7">
            <botton
            class="border rounded border-line p-2 bg-white font-semibold"
            name="filters"
            id="filter-botton"
            @click="showFilterModal = true"
            >
                <div class="flex gap-2">
                    <div><img :src="FilterIcon"/></div>
                    <div>{{filters.period}} · {{filters.metric}} · {{filters.supermarket}}</div>
                </div>
            </botton>
        </div>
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
              class="h-[42px] w-12 rounded-md border border-line bg-white text-ink transition hover:bg-subtle disabled:cursor-not-allowed disabled:opacity-40"
              :disabled="pagination.page <= 1"
              @click="goToPage(pagination.page - 1)"
            >←</button>
            <span class="min-w-24 px-2 text-center text-small text-secondary" aria-live="polite">
              Página {{ pagination.page }} de {{ pagination.totalPages }}
            </span>
            <button
              type="button"
              aria-label="Página siguiente"
              class="h-[42px] w-12 rounded-md border border-line bg-white text-ink transition hover:bg-subtle disabled:cursor-not-allowed disabled:opacity-40"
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

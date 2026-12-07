<template>
<div class="flex flex-col gap-4 p-2 md:gap-6">
    <div class="font-bold text-h1">Productos</div>
    <div class="flex w-full items-center gap-2 rounded-lg border border-line bg-surface px-3 py-1.5 transition focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/15">
         <img :src="SearchIcon" alt="" class="size-5 shrink-0" />

         <input
           class="min-w-0 flex-1 border-0 bg-transparent px-2 py-3 outline-none placeholder:text-ink-muted focus:ring-0"
           type="search"
           placeholder="Aceite, huevos..."
           v-model="name"
           @keyup="debounce(()=>handleFiltersChange({...filters,q: name}))"
         />

    </div>
    <div class="flex items-center justify-between gap-3 text-small">
        <div class="font-semibold text-ink-2">
               {{products?.length}} productos
        </div>
        <div>
            <select class="min-h-10 rounded-md border border-line bg-surface px-3 text-small text-ink transition focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15" @change="handleFiltersChange({ ...filters, sort })" v-model="sort">
                <option v-for="option in PRODUCTS_SORT" :key="option" >{{option}}</option>
            </select>
        </div>
    </div>
    <div class="grid gap-3 md:grid-cols-2 xl:grid-cols-3" :aria-busy="loading">
        <template v-if="loading && products.length === 0">
            <ProductCardSkeleton v-for="n in perPage" :key="n" />
        </template>
        <ProductCard v-else v-for="product in products" :product="product" :key="product.id"/>
    </div>
    <nav v-if="pagination.totalPages > 1" aria-label="Paginación de productos" class="flex items-center justify-center gap-2 pt-2">
        <button
          type="button"
          aria-label="Página anterior"
          class="h-11 w-12 rounded-md border border-line bg-surface text-ink transition hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-not-allowed disabled:opacity-40"
          :disabled="pagination.page <= 1"
          @click="goToPage(pagination.page - 1)"
        >←</button>
        <span class="min-w-24 px-2 text-center text-small text-secondary" aria-live="polite">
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
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import SearchIcon from "../assets/SearchIcon.svg"
import ProductCard from "../components/ProductCard.vue";
import ProductCardSkeleton from "../components/ProductCardSkeleton.vue";
import { useProducts } from "../api/useProducts";
import { PRODUCTS_SORT, type ProductsFilters } from "../enums/products";

const route = useRoute()
const name = ref<string>(String(route.query.q ?? ""))
const sort = ref<ProductsFilters['sort']>(PRODUCTS_SORT[0])
const debounceId = ref<ReturnType<typeof setTimeout> | null>(null)

const { getProducts, products, filters, pagination, loading, perPage } = useProducts({ q: name.value })

watch(() => route.query.q, (q) => {
  name.value = String(q ?? "")
  void getProducts({ ...filters.value, q: name.value, page: 1 })
})

function handleFiltersChange(newFilters: ProductsFilters) {
  void getProducts({ ...newFilters, page: 1 })
}

function goToPage(page: number) {
  if (page >= 1 && page <= pagination.value.totalPages && page !== pagination.value.page) {
    void getProducts({ ...filters.value, page })
  }
}

function debounce(callback: Function) {

  if (debounceId.value) clearTimeout(debounceId.value)
  debounceId.value = setTimeout(callback, 500)
}



</script>

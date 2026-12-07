<template>
<div class="p-2 flex flex-col gap-2">
    <div class="text-accent text-small">
        SEGUIMIENTO DIARIO DE PRECIOS
    </div>
    <div class="text-2xl font-bold">
        ¿Está caro hoy? Compáralo con su histórico.
    </div>
    <div>
        <div class="flex w-full items-center py-2 justify-between rounded-lg border-2 border-accent
         px-4">
             <img :src="SearchIcon" alt="" class="size-5 shrink-0" />

             <input
               class="min-w-0 border-0 py-3 outline-none"
               type="search"
               placeholder="Aceite, huevos..."
               v-model="query"
             />

             <button @click="handleSearchProduct" type="button" class=" bg-accent text-accent-subtle px-4 py-3 rounded-md">
                 Buscar
             </button>
           </div>
    </div>
           <p v-if="homeProducts.error.value" class="text-down">No se pudieron cargar los datos.</p>
           <div class=" p-4 rounded-lg border border-line bg-surface flex flex-col gap-3">
               <strong>En su mínimo histórico hoy</strong>
               <div class="flex flex-col gap-4" :aria-busy="homeProducts.loading.value">
                   <div v-if="homeProducts.loading.value" class="space-y-4" aria-hidden="true">
                       <div v-for="n in 3" :key="n" class="animate-pulse motion-reduce:animate-none flex items-center gap-3">
                           <div class="size-16 shrink-0 rounded-md bg-skeleton"></div>
                           <div class="flex-1 space-y-2">
                               <div class="h-3 w-1/3 rounded bg-skeleton"></div>
                               <div class="h-4 w-4/5 rounded bg-skeleton"></div>
                               <div class="h-3 w-1/2 rounded bg-skeleton"></div>
                           </div>
                       </div>
                   </div>
                   <ProductCardContent v-else v-for="product in homeProducts.historicalMinimumsProducts.value" :key="product.id" :product="product"/>
               </div>
           </div>
    <div>
           <div class="flex flex-col gap-4">
               <div class="font-bold text-h4">Últimos 30 días</div>
               <div class="relative flex w-4/6 rounded bg-gray-100">
                <ButtonGroup
                     :currentOption="trendTabs[selectedTab]"
                     :optionsList="trendTabs"
                     @onChangeOption="(selectedOption) => selectedTab = selectedOption"
                />
               </div>

               <div class="bg-accent-subtle rounded-lg flex flex-col gap-2 p-2" :aria-busy="homeProducts.loading.value">
                 <template v-if="homeProducts.loading.value">
                   <ProductCardSkeleton v-for="n in 3" :key="n" />
                 </template>
                 <ProductCard v-else
                 v-for="product in selectedTrendProducts" :key='`${product.id}-${selectedTab}`'
                 :product="product"/>
               </div>
           </div>
    </div>
</div>
</template>

<script setup>
import SearchIcon from "../assets/SearchIcon.svg"
import ProductCard from "../components/ProductCard.vue"
import ProductCardContent from "../components/ProductCardContent.vue"
import ProductCardSkeleton from "../components/ProductCardSkeleton.vue"
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
const query = ref('')
const router = useRouter()
import { useHome } from "../api/useHome"
import ButtonGroup from "../components/ButtonGroup.vue"
import { TREND_TAB_OPTIONS } from '../enums/trends'

const homeProducts = useHome()
const trendTabs = TREND_TAB_OPTIONS
const selectedTab = ref(0)
const trendProducts = [
  homeProducts.biggestIncreaseProducts,
  homeProducts.biggestDecreaseProducts,
  homeProducts.mostChangesProducts,
]

const selectedTrendProducts = computed(
  () => {
    return trendProducts[selectedTab.value].value
  }
)

function handleSearchProduct() {
  router.push({ path: '/productos', query: { q: query.value.trim() } })
}

</script>

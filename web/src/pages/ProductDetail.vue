<template>
<div v-if="id" :key="product.id" class="flex flex-col gap-3 p-2">
    <div class="flex gap-2">
        <ProductImage class="w-24 shrink-0"  :url="product.imageUrl"/>
        <div class="flex flex-col gap-1">
           <div class="flex gap-2">
               <SupermarketBadge :supermarketName="product?.supermarket?.name"/>
           </div>
           <div class="text-small text-secondary">
               {{product.brand}}
           </div>
           <div class="font-semibold text-lg">
               {{product.name}}
           </div>
        </div>
    </div>
    <div class="text-secondary text-small">
        {{product.quantity}} {{product.quantityUnit}} · EAN {{product.ean}}
    </div>
    <div class="text-h1 font-semibold flex gap-3">
        {{product.packagePrice}} €<div class="text-sm text-secondary self-baseline-last"> {{product.referencePrice}} €/{{product.quantityUnit}} </div>
    </div>

    <div class="border-line border bg-surface rounded-lg p-4">
        <div class="flex justify-between">
            <div>Histórico (€/{{product.quantityUnit}})</div>
            <div class="text-secondary"> {{historic.length}} registros</div>
        </div>
        <div> botones </div>
        <div class=" h-64 w-full">
            <VChart :option="option" autoresize  />
        </div>
    </div>

</div>

</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import ProductImage from '../components/ProductImage.vue';
import { useDetails } from '../api/useDetails';
import { useHistoric } from '../api/useHistoric'
import SupermarketBadge from '../components/SupermarketBadge.vue';
import { use } from 'echarts/core'
import { LineChart } from 'echarts/charts'
import { CanvasRenderer } from 'echarts/renderers'
import { GridComponent, TooltipComponent, DataZoomComponent } from 'echarts/components'
import VChart from 'vue-echarts'
use([LineChart, GridComponent, TooltipComponent, DataZoomComponent, CanvasRenderer])

const { id } = defineProps<{ id: string }>()
const baseOption = ref({
  color: ['#2563eb'],                       // color de la línea
  grid: { left: 48, right: 16, top: 24, bottom: 32 },
  tooltip: {
    trigger: 'axis',
    formatter: (params: any[]) => {
      const p = params[0]
      const fecha = new Date(p.axisValue).toLocaleDateString('es-ES', {
        day: '2-digit', month: '2-digit', year: 'numeric',
      })
      const precio = Number(p.value[1]).toFixed(2).replace('.', ',')
      return `${fecha}<br/><b>${precio} €</b>`
    },
  },
  xAxis: {
    type: 'time',
    axisLabel: { color: '#6b7280', fontSize: 11 },
  },
  yAxis: {
    type: 'value',
    axisLabel: { formatter: '{value} €', color: '#6b7280' },
    splitLine: { lineStyle: { color: '#e5e7eb' } },
  },
  series: [],
})

const option = computed(() => {
  return {
    ...baseOption.value,
    series: [{
      type: 'line',
      smooth: true,
      symbol: 'none',                 // sin puntos
      showSymbol: false,              // refuerzo, por si el tipo de gráfica los fuerza
      emphasis: { disabled: true },   // quita el punto que aparece al pasar el ratón
      lineStyle: { width: 2 },
      areaStyle: { opacity: 0.1 },
      data: historic.value.map((p) => { return [p.date, p.referencePrice] })
    }]
  }
})

const { product, stats, loading, error, getProductDetails } = useDetails()

const { historic, loading: historicLoading, error: historicError, getProductHistoric} = useHistoric()


getProductHistoric(id)
getProductDetails(id)

</script>

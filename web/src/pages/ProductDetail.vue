<template>
<div v-if="id" :key="product.id" class="flex flex-col gap-3 p-2">
    <div class="flex gap-2">
        <ProductImage class="w-1/3 shrink-0"  :url="product.imageUrl"/>
        <div class="flex flex-col gap-1">
           <div class="flex gap-2">
               <SupermarketBadge :supermarketName="product.supermarket?.name ?? ''"/>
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

    <div class="border-line border bg-surface rounded-lg p-4 flex flex-col gap-4">
        <div class="flex justify-between">
            <div>Histórico (€/{{product.quantityUnit}})</div>
            <div class="text-secondary"> {{historic.length}} registros</div>
        </div>
        <div class="relative flex w-4/6 rounded-md bg-gray-100 ">
            <ButtonGroup
                 :currentOption="selectedPeriod"
                 :optionsList="periods"
                 @onChangeOption="handlePeriodChange"
            />
        </div>
        <div class="h-64 w-full">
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
import { GridComponent, TooltipComponent, DataZoomComponent, MarkLineComponent } from 'echarts/components'
import VChart from 'vue-echarts'
import ButtonGroup from '../components/ButtonGroup.vue';
use([LineChart, GridComponent, TooltipComponent, DataZoomComponent, MarkLineComponent, CanvasRenderer])

const { id } = defineProps<{ id: string }>()

const periods = ["30 d", "90 d", "1 año", "Todo"]
const selectedPeriod = ref("30 d")

const { product, stats, getProductDetails } = useDetails()

const { historic, getProductHistoric } = useHistoric()

function handlePeriodChange(index: number) {
  selectedPeriod.value = periods[index]
  void getProductHistoric(id, selectedPeriod.value)
}
const baseOption = ref({
  color: ['#2563eb'],                       // color de la línea
  grid: { left: 48, right: 16, top: 24, bottom: 32 },
  tooltip: {
    trigger: 'axis',
  extraCssText: 'background: #1f2937; color: #f9fafb; border-radius: 10px; padding: 8px 12px; box-shadow: 0 4px 12px rgba(0,0,0,.15);',
    formatter: (params: any[]) => {
      const p = params[0]
      const fecha = new Date(p.axisValue).toLocaleDateString('es-ES', {
        day: '2-digit', month: 'short', year: 'numeric',
      })
      const precio = Number(p.value[1]).toFixed(2).replace('.', ',')
      return `<div class="text-accent-subtle flex flex-col gap-1">
        <div>${fecha}</div>
        <div class="font-semibold">${precio} €/${product.value.quantityUnit}</div>
      </div>`
    },
  },
  xAxis: {
    type: 'time',
    splitNumber: 5,
    axisLabel: {
      color: '#6b7280',
      fontSize: 11,
      formatter: {
        day: '{d}',
        month: '\n{MMM}',
        year: '{yyyy}',
      },
    },
  },
  yAxis: {
    type: 'value',
    axisLabel: { formatter: '{value} €', color: '#6b7280' },
    splitLine: { lineStyle: { color: '#e5e7eb' } },
  },
  series: [],
})
const meanPrice = computed(() => {
  console.log("comput", stats.value?.all?.meanReferencePrice)
  return stats.value?.all?.meanReferencePrice ?? null
})
const option = computed(() => {
  return {
    ...baseOption.value,
    series: [{
      markLine: meanPrice.value == null ? undefined : {
          symbol: 'none',
          silent: true,
          lineStyle: { color: '#ef4444', type: 'dashed', width: 1.5 },
          label: { formatter: 'Media {c} €', position: 'insideEndTop', color: '#ef4444' },
          data: [{ yAxis: meanPrice.value }],
        },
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



getProductHistoric(id)
getProductDetails(id)

</script>

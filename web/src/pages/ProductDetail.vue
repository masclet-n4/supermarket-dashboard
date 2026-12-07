<template>
<div v-if="id && detailsLoading" class="flex animate-pulse motion-reduce:animate-none flex-col gap-4 p-2 md:gap-6 md:p-4" aria-busy="true" aria-label="Cargando producto">
    <div class="flex gap-3 md:gap-8">
        <div class="aspect-square w-1/3 shrink-0 rounded-lg bg-skeleton md:w-56"></div>
        <div class="flex flex-1 flex-col justify-center gap-3">
            <div class="h-4 w-1/3 rounded bg-skeleton"></div>
            <div class="h-3 w-1/2 rounded bg-skeleton"></div>
            <div class="h-5 w-4/5 rounded bg-skeleton"></div>
        </div>
    </div>
    <div class="h-3 w-1/2 rounded bg-skeleton"></div>
    <div class="h-8 w-1/3 rounded bg-skeleton"></div>
    <div class="rounded-lg border border-line bg-surface p-4">
        <div class="mb-4 h-4 w-1/3 rounded bg-skeleton"></div>
        <div class="h-64 rounded-md bg-skeleton md:h-80"></div>
    </div>
    <div class="grid grid-cols-2 gap-2 md:grid-cols-3">
        <div v-for="n in 3" :key="n" class="h-24 rounded-lg border border-line bg-skeleton"></div>
    </div>
</div>
<p v-else-if="id && detailsError" role="alert" class="p-2 text-down">No se pudo cargar el producto.</p>
<div v-else-if="id && product.name" :key="product.id" class="flex flex-col gap-4 p-2 md:gap-6 md:p-4">
    <div class="flex items-center gap-3 md:gap-8">
        <ProductImage class="w-1/3 shrink-0 md:w-56" :url="product.imageUrl"/>
        <div class="flex min-w-0 flex-1 flex-col gap-2">
           <div class="flex gap-2">
               <SupermarketBadge :supermarketName="product.supermarket?.name ?? ''"/>
           </div>
           <div class="text-small text-ink-muted">
               {{product.brand}} · {{product.origin}}
           </div>
           <div class="text-price font-semibold leading-snug md:text-h1">
               {{product.name}}
           </div>
           <div class="text-small text-ink-muted">
               {{product.quantity}} {{product.quantityUnit}} · EAN {{product.ean}}
           </div>
           <div class="num mt-1 flex flex-wrap items-baseline gap-3 text-h1 font-semibold md:text-display">
               {{formatEs(product.packagePrice)}} €<div class="text-small font-normal text-ink-muted">{{formatEs(product.referencePrice)}} €/{{product.quantityUnit}}</div>
           </div>
        </div>
    </div>

    <div class="flex flex-col gap-4 rounded-lg border border-line bg-surface p-4 md:p-6">
        <div class="flex items-center justify-between gap-2">
            <div class="font-semibold text-h3 md:text-h2">Histórico (€/{{product.quantityUnit}})</div>
            <div class="shrink-0 text-small text-ink-muted">{{historic.length}} registros</div>
        </div>
        <div class="relative flex w-full max-w-md rounded-md bg-subtle p-1">
            <ButtonGroup
                 :currentOption="selectedPeriod"
                 :optionsList="periods"
                 @onChangeOption="handlePeriodChange"
            />
        </div>
        <div class="h-64 w-full md:h-80" :aria-busy="historicLoading && historic.length === 0">
            <div v-if="historicLoading && historic.length === 0" class="h-full animate-pulse motion-reduce:animate-none rounded-md bg-skeleton" aria-hidden="true"></div>
            <p v-else-if="historicError && historic.length === 0" role="alert" class="pt-4 text-small text-down">No se pudo cargar el histórico.</p>
            <VChart v-else :option="option" autoresize />
        </div>
    </div>

    <div class="grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-3">
        <div class="flex min-w-0 flex-col gap-2 rounded-lg border border-line bg-surface p-3 md:p-4">
            <div class="text-small text-ink-muted">Cambio de precio (%)</div>
            <div class="num text-price font-semibold">
                <PrettyStat :withoutBg="true" :num="stats[PERIOD_STATS_MAP[selectedPeriod]]?.priceDifferenceFromMeanPercent" metric="percent"/>
            </div>
        </div>
        <div class="flex min-w-0 flex-col gap-2 rounded-lg border border-line bg-surface p-3 md:p-4">
            <div class="text-small text-ink-muted">Cambio de precio (€/{{product.quantityUnit}})</div>
            <div class="num text-price font-semibold">
                <PrettyStat :withoutBg="true" :num="stats[PERIOD_STATS_MAP[selectedPeriod]]?.priceDifferenceFromMean" metric="absolute" :quantityUnit="product.quantityUnit ?? ''"/>
            </div>
        </div>
        <div class="flex min-w-0 flex-col gap-2 rounded-lg border border-line bg-surface p-3 md:p-4">
            <div class="text-small text-ink-muted">Cambios de precio</div>
            <div class="num text-price font-semibold">
              <PrettyStat withoutBg :num="stats[PERIOD_STATS_MAP[selectedPeriod]]?.numChanges" :isChanges="true"/>
            </div>
        </div>
    </div>

    <div class="grid gap-3 md:grid-cols-2">
    <div class="flex flex-col gap-2 rounded-lg border border-line bg-surface p-4">
        <details>
          <summary class="cursor-pointer font-semibold text-ink">Alérgenos</summary>
          <div v-if="product.allergens" class="pt-3 text-small leading-relaxed text-ink-2" v-html="product.allergens"></div>
          <div v-else class="pt-3 text-small text-ink-muted">No hay información sobre los alérgenos.</div>

        </details>
    </div>

    <div class="flex flex-col gap-2 rounded-lg border border-line bg-surface p-4">
        <details>
          <summary class="cursor-pointer font-semibold text-ink">Ingredientes</summary>
              <div v-if="product.ingredients" class="pt-3 text-small leading-relaxed text-ink-2" v-html="product.ingredients"></div>
              <div v-else class="pt-3 text-small text-ink-muted">No hay información sobre los ingredientes.</div>
        </details>
    </div>

    <div class="flex flex-col gap-2 rounded-lg border border-line bg-surface p-4">
        <details>
          <summary class="cursor-pointer font-semibold text-ink">Información nutricional</summary>
            <div class="pt-3 text-small text-ink-muted">Próximamente.</div>
        </details>
    </div>

    <a :href="product.sourceUrl ?? undefined" class="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-accent px-4 py-3 text-small font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 md:col-span-2 md:mx-auto md:w-auto md:min-w-56">
        Ver en {{product.supermarket?.name}}
        <img :src="BrowseIcon" alt="" class="size-4" />
    </a>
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
import { GridComponent, TooltipComponent, DataZoomComponent, MarkLineComponent,LegendComponent } from 'echarts/components'
import VChart from 'vue-echarts'
import ButtonGroup from '../components/ButtonGroup.vue';
import PrettyStat from '../components/PrettyStat.vue';
import BrowseIcon from "../assets/BrowseIcon.svg"
import { formatEs } from '../format'


use([LineChart, GridComponent, TooltipComponent, DataZoomComponent, MarkLineComponent,LegendComponent, CanvasRenderer])

const { id } = defineProps<{ id: string }>()

const PERIOD_STATS_MAP = {
  '30 d': 'd30',
  '90 d': 'd90',
  '1 año': 'd356',
  'Todo': 'all',
} as const
const periods = Object.keys(PERIOD_STATS_MAP) as (keyof typeof PERIOD_STATS_MAP)[]
const selectedPeriod = ref<keyof typeof PERIOD_STATS_MAP>("30 d")

const { product, stats, loading: detailsLoading, error: detailsError, getProductDetails } = useDetails()

const { historic, loading: historicLoading, error: historicError, getProductHistoric } = useHistoric()

function handlePeriodChange(index: number) {
  selectedPeriod.value = periods[index]
  void getProductHistoric(id, selectedPeriod.value)
}

const baseOption = ref({
  color: ['#2563eb'],
  legend: {
    data: ['Precio referencia', 'Precio medio', 'Máximo', 'Mínimo'],
    itemStyle: { opacity: 0 },      // oculta solo el punto
    textStyle: { color: '#6b7280' },
    bottom: 0, left: 'center'
  },  // color de la línea
  grid: { left: 48, right: 16, top: 24, bottom: 80 },
  tooltip: {
    trigger: 'axis',
  extraCssText: 'background: #1f2937; color: #f9fafb; border-radius: 10px; padding: 8px 12px; box-shadow: 0 4px 12px rgba(0,0,0,.15);',
  formatter: (params: any[]) => {
    const p = params[0]
    const fecha = new Date(p.axisValue).toLocaleDateString('es-ES', {
      day: '2-digit', month: 'short', year: 'numeric',
    })
    const precio = Number(p.value[1]).toFixed(2).replace('.', ',')
    const valores = historic.value.map(h => h.referencePrice).filter((v): v is number => v != null)
    const f = (n: number) => n.toFixed(2).replace('.', ',')
    const media = meanPrice.value
    return `<div class="text-accent-subtle flex flex-col gap-1">
      <div>${fecha}</div>
      <div class="font-semibold text-h3">${precio} €/${product.value.quantityUnit}</div>
      <div>Máx ${f(Math.max(...valores))} €/${product.value.quantityUnit}</div>
      ${media != null ? `<div>Media ${f(media)} €/${product.value.quantityUnit}</div>` : ''}
      <div>Mín ${f(Math.min(...valores))} €/${product.value.quantityUnit}</div>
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

  return stats.value?.all?.meanReferencePrice ?? null
})
const option = computed(() => {

  return {
    ...baseOption.value,
    series: [{
      name: 'Precio referencia',
      animationDuration: 500,           // carga inicial (por defecto 1000 ms en line)
      animationEasing: 'cubicOut',
      animationDurationUpdate: 200,     // al cambiar de periodo (por defecto 300 ms)
      animationEasingUpdate: 'cubicInOut',
      markLine: {
        symbol: 'none',
        silent: true,
        label: { show: false },
        data: [
          ...(meanPrice.value == null ? [] : [{
            name: 'Media', yAxis: meanPrice.value,
            lineStyle: { color: 'grey', type: 'dashed', width: 1.5 },
          }]),
          {
            name: 'Máximo', type: 'max',
            lineStyle: { color: 'green', type: 'dashed', width: 1.5 },
          },
          {
            name: 'Mínimo', type: 'min',
            lineStyle: { color: 'green', type: 'dashed', width: 1.5 },
          },
        ],
      },
      type: 'line',
      smooth: true,
      symbol: 'none',                 // sin puntos
      showSymbol: false,              // refuerzo, por si el tipo de gráfica los fuerza
      emphasis: { disabled: true },   // quita el punto que aparece al pasar el ratón
      lineStyle: { width: 2 },
      areaStyle: { opacity: 0.1 },
      data: historic.value.map((p) => { return [p.date, p.referencePrice] })
    },
      {
        name: 'Precio medio',
        type: 'line',
        data: [],                                   // sin datos, solo existe para la leyenda
        symbol: 'none',
        emphasis: { disabled: true },
        lineStyle: { color: 'gray', type: 'dashed', width: 1.5 },
        silent: true,
      },
      {
        name: 'Máximo',
        type: 'line',
        data: [],                                   // sin datos, solo existe para la leyenda
        symbol: 'none',
        emphasis: { disabled: true },
        lineStyle: { color: 'red', type: 'dashed', width: 1.5 },
        silent: true,
      },
      {
        name: 'Mínimo',
        type: 'line',
        data: [],                                   // sin datos, solo existe para la leyenda
        symbol: 'none',
        emphasis: { disabled: true },
        lineStyle: { color: 'green', type: 'dashed', width: 1.5 },
        silent: true,
      },
]
  }
})



getProductHistoric(id)
getProductDetails(id)

</script>

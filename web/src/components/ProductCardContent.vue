<template>
<RouterLink :to="`/producto/${product.id}`">
    <div class="flex w-full items-center gap-3 text-over" :class="desktopCard && 'md:flex-col md:items-stretch md:gap-4 md:text-meta'">
        <div class="w-1/5 shrink-0 self-center" :class="desktopCard && 'md:w-full'">
            <ProductImage :url="product.imageUrl" :desktop-wide="desktopCard"/>
        </div>
        <div class="min-w-0 flex-1" :class="desktopCard && 'md:w-full'">
            <div class="flex flex-wrap gap-2">
                <div v-if="product.supermarket"><SupermarketBadge :supermarketName="product.supermarket.name"/></div>
                <HistoricalMinimumBadge v-if="product.isHistoricalMinimum"/>
            </div>
            <div
              class="line-clamp-2 font-semibold leading-snug"
              :class="desktopCard ? 'mt-2 text-body md:text-h3' : 'text-small'"
            >{{ product.name }}</div>
            <div class="flex items-baseline gap-1 truncate" :class="desktopCard && 'md:mt-1'">
                <div class="num font-semibold" :class="desktopCard ? 'text-price' : 'text-h4'">{{ formatEs(product.packagePrice) }} €</div>
                <div class="text-ink-muted" :class="desktopCard && 'text-small'">· {{ formatEs(product.referencePrice) }} €/{{ product.quantityUnit }}</div>
            </div>
        </div>
        <div class="flex shrink-0 flex-col items-end self-center" :class="desktopCard && 'md:flex-row md:items-center md:justify-between md:self-stretch'">
            <PrettyStat :num="product.statValue" :metric="product.statMetric" :isChanges="product.statType === TREND_STAT_TYPE.CHANGES" :quantityUnit="product.quantityUnit"/>
            <div
            v-if="product.statType && product.statType !== TREND_STAT_TYPE.CHANGES"
            class="text-right text-meta text-ink-muted"
            >
              <PrettyDiff :num="product.altValue" :metric="getAltMetric()" :quantityUnit="product.quantityUnit"/>
            </div>
        </div>
    </div>
</RouterLink>
</template>

<script setup lang="ts">
import HistoricalMinimumBadge from './HistoricalMinimumBadge.vue'
import PrettyDiff from './PrettyDiff.vue'
import PrettyStat from './PrettyStat.vue'
import ProductImage from './ProductImage.vue'
import SupermarketBadge from './SupermarketBadge.vue'
import { formatEs } from '../format'
import { TREND_METRIC, TREND_STAT_TYPE, type TrendMetric } from '../enums/trends'

const props = withDefaults(defineProps<{
  product: any
  desktopCard?: boolean
}>(), { desktopCard: false })

const desktopCard = props.desktopCard

function getAltMetric(): TrendMetric | null {
  if (props.product.statMetric === TREND_METRIC.PERCENT) return TREND_METRIC.ABSOLUTE
  if (props.product.statMetric === TREND_METRIC.ABSOLUTE) return TREND_METRIC.PERCENT
  return null
}
</script>

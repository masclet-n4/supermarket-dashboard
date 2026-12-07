<template>
<RouterLink :to="`/producto/${product.id}`">
    <div class="flex w-full items-center gap-3 text-over">
        <div class="w-1/5 shrink-0 self-center">
            <ProductImage :url="imageUrl"/>
        </div>
        <div class="min-w-0 flex-1">
            <div class="flex gap-2">
                <div v-if="supermarket"><SupermarketBadge :supermarketName="supermarket.name"/></div>
                    <HistoricalMinimumBadge v-if="isHistoricalMinimum"/>
            </div>
            <div class="line-clamp-2 text-small font-semibold leading-snug">{{name}}</div>
            <div class="truncate flex">
                <div class="text-h4 font-semibold num">{{formatEs(packagePrice)}} €</div> <div class="self-center ml-1"> · {{formatEs(referencePrice)}}  €/{{quantityUnit}} </div>
            </div>
        </div>
        <div class="flex shrink-0 flex-col items-end self-center">
             <PrettyStat :num="statValue" :metric="statMetric" :isChanges="product.statType === TREND_STAT_TYPE.CHANGES" :quantityUnit="product.quantityUnit"/>
            <div
            v-if="product.statType && product.statType !== TREND_STAT_TYPE.CHANGES"
            class="text-right text-meta text-ink-muted"
            >
              <PrettyDiff :num="altValue"  :metric="getAltMetric()" :quantityUnit="quantityUnit"/>
            </div>
        </div>
    </div>
</RouterLink>
</template>

<script setup lang="ts">
import HistoricalMinimumBadge from './HistoricalMinimumBadge.vue';
import PrettyDiff from './PrettyDiff.vue';
import PrettyStat from './PrettyStat.vue';
import ProductImage from './ProductImage.vue';
import SupermarketBadge from './SupermarketBadge.vue';
import { formatEs } from '../format';
import { TREND_METRIC, TREND_STAT_TYPE, type TrendMetric } from '../enums/trends';

const {product} = defineProps < {
product: any
}>()

const {
  referencePrice,
  imageUrl,
  name,
  packagePrice,
  supermarket,
  statValue,
  statMetric,
  altValue,
  isHistoricalMinimum,
  quantityUnit
} = product

function getAltMetric(): TrendMetric | null {
  if (statMetric === TREND_METRIC.PERCENT) return TREND_METRIC.ABSOLUTE
  if (statMetric === TREND_METRIC.ABSOLUTE) return TREND_METRIC.PERCENT
  return null
}

</script>

<template>
<div v-if="!isChanges">
    <div :class="`${ getStyle() } flex gap-2 px-1 font-semibold rounded`">
            <div>{{getSign()}}</div>
            <div> {{formatEs(num)}}</div>
            <div v-if="metric === TREND_METRIC.PERCENT"> %</div>
            <div v-if="metric === TREND_METRIC.ABSOLUTE"> €/{{quantityUnit}}</div>
    </div>
</div>
<div v-else>
  <div :class="`${ getStyle() } rounded p-1`"> {{num}} cambios </div>
</div>
</template>

<script setup lang="ts">
import { formatEs } from '../format'
import { TREND_METRIC, type TrendMetric } from '../enums/trends'
const {num, metric, isChanges, quantityUnit, withoutBg} = defineProps < {
  num: number,
  metric: TrendMetric | null,
  quantityUnit: string,
  isChanges: boolean,
  withoutBg: boolean,
}>()


const getSign = () => {
  if (num < 0) return "▼"
  if (num > 0) return "▲"
}

const getStyle = () => {
  if(isChanges)  return `${withoutBg ? "" : "bg-gray"} `
  if(num < 0) return `${withoutBg ? "" : "bg-down-bg"} text-down`
  if (num > 0) return `${withoutBg ? "" : "bg-up-bg"} text-up`
 return `${withoutBg ? "" : "bg-gray"} `
}


</script>

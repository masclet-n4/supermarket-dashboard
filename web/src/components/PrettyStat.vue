<template>
<div v-if="!props.isChanges">
    <div :class="`${ getStyle() } flex gap-2 px-1 font-semibold rounded`">
            <div>{{getSign()}}</div>
            <div> {{formatEs(props.num)}}</div>
            <div v-if="props.metric === TREND_METRIC.PERCENT"> %</div>
            <div v-if="props.metric === TREND_METRIC.ABSOLUTE"> €/{{props.quantityUnit}}</div>
    </div>
</div>
<div v-else>
  <div :class="`${ getStyle() } rounded p-1`"> {{props.num ?? '—'}} cambios </div>
</div>
</template>

<script setup lang="ts">
import { formatEs } from '../format'
import { TREND_METRIC, type TrendMetric } from '../enums/trends'
const props = withDefaults(defineProps<{
  num: number | null | undefined,
  metric?: TrendMetric | null,
  quantityUnit?: string,
  isChanges?: boolean,
  withoutBg?: boolean,
}>(), {
  metric: null,
  quantityUnit: '',
  isChanges: false,
  withoutBg: false,
})


const getSign = () => {
  if (props.num != null && props.num < 0) return "▼"
  if (props.num != null && props.num > 0) return "▲"
}

const getStyle = () => {
  if(props.isChanges)  return `${props.withoutBg ? "" : "bg-subtle text-ink-2"} `
  if(props.num != null && props.num < 0) return `${props.withoutBg ? "" : "bg-down-bg"} text-down`
  if (props.num != null && props.num > 0) return `${props.withoutBg ? "" : "bg-up-bg"} text-up`
  return `${props.withoutBg ? "" : "bg-subtle text-ink-2"} `
}


</script>

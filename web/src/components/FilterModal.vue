<script setup>
import { computed, ref, watch } from 'vue'
import ButtonGroup from './ButtonGroup.vue';
import {
  DEFAULT_TREND_FILTERS,
  TREND_METRIC_OPTIONS,
  TREND_PERIOD_OPTIONS,
  TREND_SUPERMARKET_OPTIONS,
} from '../enums/trends'

const props = defineProps({
  open: Boolean,
  filters: { type: Object, default: () => ({ ...DEFAULT_TREND_FILTERS }) },
})


const emit = defineEmits(['close','onChangeFilters'])

const periodOptions = TREND_PERIOD_OPTIONS
const selectedPeriod = ref(DEFAULT_TREND_FILTERS.period)

const metricOptions = TREND_METRIC_OPTIONS
const selectedMetric = ref(DEFAULT_TREND_FILTERS.metric)

const supermarketOptions = TREND_SUPERMARKET_OPTIONS
const selectedSupermarket = ref(DEFAULT_TREND_FILTERS.supermarket)

const lastFilter = ref({ ...DEFAULT_TREND_FILTERS })

watch(() => props.open, (open) => {
  if (!open) return
  selectedPeriod.value = props.filters.period
  selectedMetric.value = props.filters.metric
  selectedSupermarket.value = props.filters.supermarket
  lastFilter.value = { ...props.filters }
})

const filterChanged = computed(() => {
  if (
    selectedPeriod.value !== lastFilter.value.period ||
    selectedMetric.value !== lastFilter.value.metric ||
    selectedSupermarket.value !== lastFilter.value.supermarket
  ) {
    return true
  }
  return false
})

const handleChangeFilters = () => {

  const newFilters = {
    period: selectedPeriod.value,
    metric: selectedMetric.value,
  supermarket: selectedSupermarket.value
  }
  lastFilter.value = newFilters
  emit('onChangeFilters', newFilters)
  emit('close')


}
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition-opacity duration-300 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-200 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="open"
        class="fixed inset-0 z-60 bg-ink/30"
        @click.self="emit('close')"
      />
    </Transition>

    <Transition
      enter-active-class="transition-transform duration-300 ease-out"
      enter-from-class="translate-y-full"
      enter-to-class="translate-y-0"
      leave-active-class="transition-transform duration-200 ease-in"
      leave-from-class="translate-y-0"
      leave-to-class="translate-y-full"
    >
      <div
        v-if="open"
        class="fixed inset-x-0 bottom-0 z-60 max-h-[85dvh] overflow-y-auto rounded-t-2xl bg-surface p-5 shadow-xl md:bottom-auto md:top-1/2 md:mx-auto md:w-full md:max-w-lg md:-translate-y-1/2 md:rounded-2xl md:shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="trend-filter-title"
      >
        <div class="flex flex-col gap-6">
          <div class="flex items-center justify-between text-ink">
            <h2 id="trend-filter-title" class="text-h3 font-semibold">Filtros</h2>
            <button type="button" aria-label="Cerrar filtros" class="rounded-md p-2 text-ink-muted transition hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent" @click="emit('close')">×</button>
          </div>
          <div class="flex flex-col gap-2">
            <div class="text-meta font-semibold tracking-wide text-ink-muted">PERIODO</div>
            <div class="relative flex w-full max-w-md rounded-md bg-subtle p-1">
              <ButtonGroup
                :currentOption="selectedPeriod"
                :optionsList="periodOptions"
                @onChangeOption="(selectedOption) => selectedPeriod = periodOptions[selectedOption]"
              />
            </div>
          </div>
          <div class="flex flex-col gap-2">
            <div class="text-meta font-semibold tracking-wide text-ink-muted">VARIACIÓN EN</div>
            <div class="relative flex w-full max-w-md rounded-md bg-subtle p-1">
              <ButtonGroup
                :currentOption="selectedMetric"
                :optionsList="metricOptions"
                @onChangeOption="(selectedOption) => selectedMetric = metricOptions[selectedOption]"
              />
            </div>
          </div>
          <div class="flex flex-col gap-2">
            <div class="text-meta font-semibold tracking-wide text-ink-muted">TIENDA</div>
            <div class="relative flex w-full max-w-md rounded-md bg-subtle p-1">
              <ButtonGroup
                :currentOption="selectedSupermarket"
                :optionsList="supermarketOptions"
                @onChangeOption="(selectedOption) => selectedSupermarket = supermarketOptions[selectedOption]"
              />
            </div>
          </div>
          <div>
            <button
              class="min-h-11 w-full rounded-md bg-accent px-4 py-3 font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              @click="handleChangeFilters()"
              :disabled="!filterChanged"
            >
              Ver resultados
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>

</style>

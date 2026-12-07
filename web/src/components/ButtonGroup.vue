<template>
      <div
        aria-hidden="true"
        :class="`${selectedOption < 0 ? 'hidden' : ''} absolute inset-y-0 left-0 flex transition-transform duration-300`"
        :style="{ transform: `translateX(${selectedOption * 100}%)`, width:  `${100 / optionsList.length}%` }"
      >
        <div class="m-1 flex-1 rounded bg-surface shadow-sm"></div>
      </div>

      <button
        v-for="(tab, index) in optionsList"
        :key="tab"
        type="button"
        :aria-pressed="selectedOption === index"
        :class="selectedOption === index ? 'font-semibold text-accent' : 'text-ink-2'"
        class="relative z-10 flex min-h-10 min-w-0 flex-1 items-center justify-center rounded px-2 text-small md:text-body transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        @click="selectedOption = index; emit('onChangeOption', index)"
      >
        {{ tab }}
      </button>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'

const { optionsList, currentOption } = defineProps < {
  optionsList: any[],
  currentOption?: string,
}>()


const emit = defineEmits(['onChangeOption'])

const currentIndexOption = computed(() => {
  return optionsList.findIndex((i) => {
    return currentOption === i
  })
})

const selectedOption = ref(currentIndexOption?.value || 0)

watch(() => currentOption, (option) => {
  if (option !== undefined) selectedOption.value = optionsList.findIndex((item) => item === option)
})

</script>

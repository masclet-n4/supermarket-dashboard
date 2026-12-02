import { ref } from 'vue'

const PERIOD_MAP: Record<string, string> = {
  "30 d": "30",
  "90 d": "90",
  "1 año": "356",
  "Todo": "all"
}

export function useHistoric() {
  const historic = ref<{ date: string; referencePrice: number | null }[]>([])
  const loading = ref(false)
  const error = ref(false)

  async function getProductHistoric(id:string, period: string = "30 d") {
    loading.value = true
    error.value = false

    try {
      const params = new URLSearchParams({
        period: PERIOD_MAP[period]
      })

      const response = await fetch(`/api/products/${id}/history?${params}`)
      if (!response.ok) throw new Error(`HTTP ${response.status}`)

      const data = await response.json()
      historic.value = data.points
    } catch (err) {
      console.error(err)
      error.value = true
    } finally {
      loading.value = false
    }
  }

  return { historic, loading, error, getProductHistoric }
}

import { ref } from 'vue'


export function useHistoric() {
  const historic = ref([])
  const loading = ref(false)
  const error = ref(false)

  async function getProductHistoric(id:string, period: string = "30") {
    loading.value = true
    error.value = false

    try {
      const params = new URLSearchParams({
        period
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

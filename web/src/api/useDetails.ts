import { ref } from 'vue'


export function useDetails() {
  const product = ref<{}>({})
  const stats = ref <{}>({})
  const loading = ref(false)
  const error = ref(false)

  async function getProductDetails(id: string) {
    loading.value = true
    error.value = false

    try {

      const response = await fetch(`/api/products/${id}`)
      if (!response.ok) throw new Error(`HTTP ${response.status}`)

      const data = await response.json()
      product.value = data.product
      stats.value = data.stats
    } catch (err) {
      console.error(err)
      error.value = true
    } finally {
      loading.value = false
    }
  }

  return { product, stats, loading, error, getProductDetails }
}

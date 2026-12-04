import { ref } from 'vue'

export type ProductPeriodStats = {
  meanReferencePrice: number | null
  priceDifferenceFromMean: number | null
  priceDifferenceFromMeanPercent: number | null
  minReferencePrice: number | null
  maxReferencePrice: number | null
  numChanges: number | null
}

export type ProductDetail = {
  id: string
  name: string | null
  brand: string | null
  supermarket: { slug: string; name: string } | null
  imageUrl: string | null
  sourceUrl: string | null
  origin: string | null
  ingredients: string | null
  allergens: string | null
  ean: string | null
  quantity: number | null
  quantityUnit: string | null
  packagePrice: number | null
  referencePrice: number | null
}

export type ProductStats = {
  d7: ProductPeriodStats | null
  d30: ProductPeriodStats | null
  d90: ProductPeriodStats | null
  d356: ProductPeriodStats | null
  all: ProductPeriodStats | null
}

export function useDetails() {
  const product = ref<Partial<ProductDetail>>({})
  const stats = ref<Partial<ProductStats>>({})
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

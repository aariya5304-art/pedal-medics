import { useState } from 'react'
import services from '../data/services.js'
import { calculateTotal } from '../utils/priceCalculator.js'

// Holds the selected services and the estimated total.
export function usePriceEstimator() {
  const [selectedIds, setSelectedIds] = useState([])

  const toggleService = (id) =>
    setSelectedIds((ids) =>
      ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id],
    )

  // Adds a service without ever removing it (used by "Book this service").
  const selectService = (id) =>
    setSelectedIds((ids) => (ids.includes(id) ? ids : [...ids, id]))

  const clearSelection = () => setSelectedIds([])

  return {
    selectedIds,
    selectedServices: services.filter((service) => selectedIds.includes(service.id)),
    toggleService,
    selectService,
    clearSelection,
    total: calculateTotal(services, selectedIds),
  }
}

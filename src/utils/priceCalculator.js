// Adds up the prices of the selected services.
export function calculateTotal(services, selectedIds) {
  return services
    .filter((service) => selectedIds.includes(service.id))
    .reduce((total, service) => total + service.price, 0)
}

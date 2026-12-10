const formatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

// formatCurrency(499) -> "₹499"
export const formatCurrency = (amount) => formatter.format(amount)

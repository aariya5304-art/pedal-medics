import { usePriceEstimator } from '../hooks/usePriceEstimator.js'
import { BookingContext } from './bookingContext.js'

export function BookingProvider({ children }) {
  const estimator = usePriceEstimator()
  return <BookingContext.Provider value={estimator}>{children}</BookingContext.Provider>
}

export default BookingProvider

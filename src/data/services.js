// Prices are in rupees (₹).
// TODO: duration is null until the workshop confirms real service times.
const services = [
  {
    id: 'puncture-repair',
    name: 'Puncture Repair',
    price: 80,
    description: 'Tube puncture fixing, tyre inspection and air filling.',
    image: '/images/puncture-repair.jpg',
    duration: null,
  },
  {
    id: 'brake-adjustment',
    name: 'Brake Adjustment',
    price: 150,
    description: 'Brake pad alignment, cable adjustment and brake testing.',
    image: '/images/brake-adjustment.jpg',
    duration: null,
  },
  {
    id: 'gear-tuning',
    name: 'Gear Tuning',
    price: 200,
    description: 'Gear shifting adjustment, derailleur tuning and testing.',
    image: '/images/gear-tuning.jpg',
    duration: null,
  },
  {
    id: 'chain-cleaning',
    name: 'Chain Cleaning & Lubrication',
    price: 120,
    description: 'Chain cleaning, lubrication and drivetrain inspection.',
    image: '/images/chain-cleaning.jpg',
    duration: null,
  },
  {
    id: 'wheel-alignment',
    name: 'Wheel Alignment',
    price: 180,
    description: 'Wheel truing, spoke adjustment and wobble correction.',
    image: '/images/wheel-alignment.jpg',
    duration: null,
  },
  {
    id: 'full-service',
    name: 'Full Bicycle Service',
    price: 499,
    description: 'Complete bicycle maintenance service.',
    image: '/images/full-service.jpg',
    duration: null,
  },
]

export default services

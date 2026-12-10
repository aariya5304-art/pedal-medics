import { Bike, CircleDot, Link2, Settings, ShieldCheck, Target, Wrench } from 'lucide-react'

// Keyed by the ids in services.js. Fallback when a photo is missing.
const serviceIcons = {
  'puncture-repair': CircleDot,
  'brake-adjustment': ShieldCheck,
  'gear-tuning': Settings,
  'chain-cleaning': Link2,
  'wheel-alignment': Target,
  'full-service': Bike,
}

export const getServiceIcon = (id) => serviceIcons[id] ?? Wrench

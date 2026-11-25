import { Bike, Car, Footprints, Motorbike, Scooter, Package } from 'lucide-react'

export const VEHICLES = [
    { value: 'bike', label: 'Velosiped', icon: Bike, badge: 'bg-green-50 text-green-700' },
    { value: 'scooter', label: 'Skuter', icon: Scooter, badge: 'bg-orange-50 text-orange-700' },
    { value: 'motorcycle', label: 'Motosikl', icon: Motorbike, badge: 'bg-red-50 text-red-700' },
    { value: 'car', label: 'Mashina', icon: Car, badge: 'bg-blue-50 text-blue-700' },
    { value: 'foot', label: 'Piyoda', icon: Footprints, badge: 'bg-purple-50 text-purple-700' },
]

const fallback = { value: '', label: '', icon: Package, badge: 'bg-soft text-brand-deep' }

export function getVehicle(value) {
    const key = (value || '').toLowerCase()
    return VEHICLES.find((v) => v.value === key) ?? { ...fallback, label: value || 'Noma’lum' }
}

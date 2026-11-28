import { Bike, Car, Footprints, Package } from 'lucide-react'

// value: API dan kelgan qiymat (o'zgarmas)
// labelKey: i18n kaliti (vehicle.bike, vehicle.scooter, ...)
export const VEHICLES = [
    { value: 'bike',       labelKey: 'vehicle.bike',       icon: Bike,       badge: 'bg-green-50 text-green-700' },
    { value: 'scooter',    labelKey: 'vehicle.scooter',    icon: Car,        badge: 'bg-orange-50 text-orange-700' },
    { value: 'motorcycle', labelKey: 'vehicle.motorcycle', icon: Car,        badge: 'bg-red-50 text-red-700' },
    { value: 'car',        labelKey: 'vehicle.car',        icon: Car,        badge: 'bg-blue-50 text-blue-700' },
    { value: 'foot',       labelKey: 'vehicle.foot',       icon: Footprints, badge: 'bg-purple-50 text-purple-700' },
]

const fallback = { value: '', labelKey: 'vehicle.unknown', icon: Package, badge: 'bg-soft text-brand-deep' }

export function getVehicle(value) {
    const key = (value || '').toLowerCase()
    return VEHICLES.find((v) => v.value === key) ?? { ...fallback, value: value || '' }
}

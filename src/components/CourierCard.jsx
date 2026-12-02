import Button from '@mui/material/Button'
import { Mail, Pencil, Phone, Trash2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { getVehicle } from '@/lib/vehicles'
import { cn } from '@/lib/utils'

function CourierCard({ courier, onEdit, onDelete }) {
    const { t } = useTranslation()
    const vehicle = getVehicle(courier.vehicle)
    const VehicleIcon = vehicle.icon
    const initial = (courier.fullname || '?').charAt(0).toUpperCase()

    return (
        <Card className="group shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/10">
            <CardHeader>
                <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-orange-300 text-2xl font-extrabold text-white shadow-md">
                    {initial}
                </div>
                <div className="min-w-0 space-y-1">
                    <CardTitle>{courier.fullname}</CardTitle>
                    <Badge className={cn(vehicle.badge)}>
                        <VehicleIcon className="size-3" /> {t(vehicle.labelKey)}
                    </Badge>
                </div>
            </CardHeader>

            <CardContent>
                <div className="space-y-1.5 rounded-xl bg-muted px-4 py-3 text-sm text-ink">
                    <p className="flex items-center gap-2">
                        <Phone className="size-4 text-subtle" /> {courier.phone}
                    </p>
                    <p className="flex items-center gap-2">
                        <Mail className="size-4 shrink-0 text-subtle" />
                        <span className="truncate">{courier.email}</span>
                    </p>
                </div>
            </CardContent>

            {(onEdit || onDelete) && (
                <CardFooter>
                    {onEdit && (
                        <Button
                            variant="contained"
                            fullWidth
                            size="small"
                            startIcon={<Pencil className="size-4" />}
                            onClick={() => onEdit(courier)}
                        >
                            {t('card.edit')}
                        </Button>
                    )}
                    {onDelete && (
                        <Button
                            variant="outlined"
                            color="error"
                            fullWidth
                            size="small"
                            startIcon={<Trash2 className="size-4" />}
                            onClick={() => onDelete(courier)}
                        >
                            {t('card.delete')}
                        </Button>
                    )}
                </CardFooter>
            )}
        </Card>
    )
}

export default CourierCard

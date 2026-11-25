import Button from '@mui/material/Button'
import DeleteDialog from './DeleteDialog.jsx'

const vehicleIcons = {
    bike: '🚲',
    scooter: '🛵',
    motorcycle: '🏍️',
    car: '🚗',
    foot: '🚶',
}

const vehicleColors = {
    bike: 'bg-green-50 text-green-700',
    scooter: 'bg-orange-50 text-orange-700',
    motorcycle: 'bg-red-50 text-red-700',
    car: 'bg-blue-50 text-blue-700',
    foot: 'bg-purple-50 text-purple-700',
}

function CourierCard({ courier, editCourier, deleteCourier }) {
    const vKey = (courier.vehicle || '').toLowerCase()

    return (
        <div className="group rounded-2xl border border-line bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(255,107,26,0.1)]">
            <div className="mb-4 flex items-center gap-4">
                <div
                    className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl text-2xl font-extrabold text-white shadow-md"
                    style={{ background: 'linear-gradient(135deg, #ff6b1a, #ffb27a)' }}
                >
                    {courier.fullname.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0">
                    <h3 className="truncate text-base font-bold text-night">{courier.fullname}</h3>
                    <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${vehicleColors[vKey] || 'bg-soft text-brand-dark'}`}
                    >
                        {vehicleIcons[vKey] || '📦'} {courier.vehicle}
                    </span>
                </div>
            </div>

            <div className="mb-4 space-y-1.5 rounded-xl bg-cream px-4 py-3">
                <p className="flex items-center gap-2 text-sm text-ink">
                    <span className="text-muted">📞</span>
                    <span>{courier.phone}</span>
                </p>
                <p className="flex items-center gap-2 truncate text-sm text-ink">
                    <span className="text-muted">✉️</span>
                    <span className="truncate">{courier.email}</span>
                </p>
            </div>

            {(editCourier || deleteCourier) && (
                <div className="flex gap-2.5">
                    {editCourier && (
                        <Button
                            variant="contained"
                            fullWidth
                            sx={{
                                borderRadius: '10px',
                                fontFamily: 'Poppins, sans-serif',
                                fontWeight: 600,
                                fontSize: '13px',
                                textTransform: 'none',
                                px: 2.5,
                                py: 0.75,
                                boxShadow: 'none',
                                background: '#ff6b1a',
                                '&:hover': { background: '#e55a0d', boxShadow: 'none' },
                            }}
                            onClick={() => editCourier(courier)}
                        >
                            Tahrirlash
                        </Button>
                    )}
                    {deleteCourier && (
                        <DeleteDialog
                            courierName={courier.fullname}
                            onConfirm={() => deleteCourier(courier._id)}
                        />
                    )}
                </div>
            )}
        </div>
    )
}

export default CourierCard

const vehicleIcons = {
    bike: '🚲',
    scooter: '🛵',
    motorcycle: '🏍️',
    car: '🚗',
    foot: '🚶',
}

function CourierCard({ courier, editCourier, deleteCourier }) {
    return (
        <div className="card courier">
            <div className="avatar">{courier.fullname.charAt(0).toUpperCase()}</div>
            <h3>{courier.fullname}</h3>
            <p className="vehicle">
                {vehicleIcons[(courier.vehicle || '').toLowerCase()] || '📦'} {courier.vehicle}
            </p>
            <p>📞 {courier.phone}</p>
            <p>✉️ {courier.email}</p>
            {(editCourier || deleteCourier) && (
                <div className="card-actions">
                    {editCourier && (
                        <button
                            className="btn btn-primary"
                            onClick={() => editCourier(courier)}
                        >
                            Tahrirlash
                        </button>
                    )}
                    {deleteCourier && (
                        <button
                            className="btn btn-outline"
                            onClick={() => deleteCourier(courier._id)}
                        >
                            O‘chirish
                        </button>
                    )}
                </div>
            )}
        </div>
    )
}

export default CourierCard

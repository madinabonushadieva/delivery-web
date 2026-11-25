import Button from '@mui/material/Button'

const inputCls = 'w-full rounded-xl border-2 border-line bg-cream px-4 py-3.5 font-sans text-[15px] text-ink outline-none transition-colors focus:border-brand'

function CourierForm({
    fullname,
    setFullname,
    email,
    setEmail,
    phone,
    setPhone,
    vehicle,
    setVehicle,
    handleSubmit,
    editingId,
}) {
    return (
        <div className="mb-8 rounded-2xl border border-line bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-lg font-bold text-night">
                {editingId ? "✏️ Kuryerni tahrirlash" : "➕ Yangi kuryer qo'shish"}
            </h2>
            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-ink">To'liq ism</label>
                        <input
                            className={inputCls}
                            type="text"
                            placeholder="Ism Familiya"
                            value={fullname}
                            onChange={(e) => setFullname(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-ink">Email</label>
                        <input
                            className={inputCls}
                            type="email"
                            placeholder="email@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-ink">Telefon</label>
                        <input
                            className={inputCls}
                            type="text"
                            placeholder="+998 90 000 00 00"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-ink">Transport</label>
                        <select
                            className={inputCls}
                            value={vehicle}
                            onChange={(e) => setVehicle(e.target.value)}
                            required
                        >
                            <option value="" disabled>Transport turini tanlang</option>
                            <option value="bike">🚲 Velosiped</option>
                            <option value="scooter">🛵 Skuter</option>
                            <option value="motorcycle">🏍️ Motosikl</option>
                            <option value="car">🚗 Mashina</option>
                            <option value="foot">🚶 Piyoda</option>
                        </select>
                    </div>
                </div>
                <div className="mt-5">
                    <Button
                        type="submit"
                        variant="contained"
                        sx={{
                            borderRadius: '10px',
                            fontFamily: 'Poppins, sans-serif',
                            fontWeight: 600,
                            fontSize: '14px',
                            textTransform: 'none',
                            px: 4,
                            py: 1.25,
                            background: '#ff6b1a',
                            boxShadow: '0 4px 14px rgba(255,107,26,0.3)',
                            '&:hover': {
                                background: '#e55a0d',
                                boxShadow: '0 6px 18px rgba(255,107,26,0.4)',
                            },
                        }}
                    >
                        {editingId ? 'Yangilash' : "Qo'shish"}
                    </Button>
                </div>
            </form>
        </div>
    )
}

export default CourierForm

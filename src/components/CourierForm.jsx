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
        <form className="form-panel" onSubmit={handleSubmit}>
            <input
                className="input"
                type="text"
                placeholder="To‘liq ism"
                value={fullname}
                onChange={(e) => setFullname(e.target.value)}
                required
            />
            <input
                className="input"
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
            />
            <input
                className="input"
                type="text"
                placeholder="Telefon"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
            />
            <select
                className="input"
                value={vehicle}
                onChange={(e) => setVehicle(e.target.value)}
                required
            >
                <option value="" disabled>Transport turi</option>
                <option value="bike">Velosiped</option>
                <option value="scooter">Skuter</option>
                <option value="motorcycle">Motosikl</option>
                <option value="car">Mashina</option>
                <option value="foot">Piyoda</option>
            </select>
            <button className="btn btn-primary btn-block" type="submit">
                {editingId ? 'Yangilash' : 'Qo‘shish'}
            </button>
        </form>
    )
}

export default CourierForm

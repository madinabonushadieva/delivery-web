import { useState, useEffect } from 'react'
import { useAuth } from '../auth.jsx'
import { getCouriers, createCourier, updateCourier, deleteCourier } from '../services/courierService.js'
import CourierForm from '../components/CourierForm.jsx'
import CourierCard from '../components/CourierCard.jsx'

function Couriers() {
    const { token } = useAuth()
    const [couriers, setCouriers] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [search, setSearch] = useState('')
    const [fullname, setFullname] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')
    const [vehicle, setVehicle] = useState('')
    const [editingId, setEditingId] = useState(null)

    async function fetchCouriers() {
        try {
            const response = await getCouriers()
            setCouriers(Array.isArray(response.data) ? response.data : [])
        } catch (error) {
            setError(error.response?.data?.message || error.message)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchCouriers()
    }, [])

    function resetForm() {
        setFullname('')
        setEmail('')
        setPhone('')
        setVehicle('')
        setEditingId(null)
    }

    async function handleSubmit(e) {
        e.preventDefault()
        setError('')
        try {
            const courier = { fullname, email, phone, vehicle }
            if (editingId) {
                await updateCourier(editingId, courier)
            } else {
                await createCourier(courier)
            }
            await fetchCouriers()
            resetForm()
        } catch (error) {
            setError(error.response?.data?.message || error.message)
        }
    }

    function editCourier(courier) {
        setFullname(courier.fullname)
        setEmail(courier.email)
        setPhone(courier.phone)
        setVehicle(courier.vehicle)
        setEditingId(courier._id)
    }

    async function handleDelete(id) {
        setError('')
        try {
            await deleteCourier(id)
            setCouriers((prev) => prev.filter((c) => c._id !== id))
        } catch (error) {
            setError(error.response?.data?.message || error.message)
        }
    }

    const filtered = couriers.filter((c) =>
        c.fullname.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <section className="section">
            <div className="container">
                <h1 className="page-title">Kuryerlarimiz</h1>
                <p className="page-sub">Yukingizni olib boradigan odamlar shular.</p>

                {token ? (
                    <CourierForm
                        fullname={fullname}
                        setFullname={setFullname}
                        email={email}
                        setEmail={setEmail}
                        phone={phone}
                        setPhone={setPhone}
                        vehicle={vehicle}
                        setVehicle={setVehicle}
                        handleSubmit={handleSubmit}
                        editingId={editingId}
                    />
                ) : (
                    <p className="info">
                        Qo‘shish, tahrirlash va o‘chirish uchun avval tizimga kiring.
                    </p>
                )}

                <input
                    className="input search"
                    type="text"
                    placeholder="🔍 Ism bo‘yicha qidirish..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                {loading && (
                    <p className="info">
                        Kuryerlar yo‘lda... (server uyg‘onmoqda, biroz sabr)
                    </p>
                )}
                {error && <p className="info error">{error}</p>}
                {!loading && !error && filtered.length === 0 && (
                    <p className="info">Kuryer topilmadi.</p>
                )}

                <div className="grid grid-3">
                    {filtered.map((c) => (
                        <CourierCard
                            key={c._id}
                            courier={c}
                            editCourier={token ? editCourier : undefined}
                            deleteCourier={token ? handleDelete : undefined}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Couriers

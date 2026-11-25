import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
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
        <div className="min-h-screen bg-cream">
            {/* sarlavha banner */}
            <div className="bg-night py-14">
                <div className="mx-auto max-w-[1200px] px-5">
                    <span className="mb-3 inline-block rounded-full bg-brand/10 px-4 py-1 text-sm font-semibold text-brand">
                        Jamoa
                    </span>
                    <h1 className="text-4xl font-extrabold text-white lg:text-5xl">
                        Kuryerlarimiz
                    </h1>
                    <p className="mt-2 text-sand">
                        Yukingizni olib boradigan ishonchli jamoa.
                    </p>
                </div>
            </div>

            <div className="mx-auto max-w-[1200px] px-5 py-10">

                {/* forma yoki xabar */}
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
                    <div className="mb-8 flex items-center gap-3 rounded-2xl border border-line bg-white px-5 py-4">
                        <span className="text-2xl">🔒</span>
                        <p className="text-sm text-muted">
                            Qo'shish, tahrirlash va o'chirish uchun{' '}
                            <Link to="/login" className="font-semibold text-brand hover:underline">
                                tizimga kiring
                            </Link>
                            .
                        </p>
                    </div>
                )}

                {/* qidiruv va hisoblagich */}
                <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <input
                        className="w-full max-w-[360px] rounded-xl border-2 border-line bg-white px-4 py-3 font-sans text-[15px] text-ink outline-none transition-colors focus:border-brand"
                        type="text"
                        placeholder="🔍 Ism bo'yicha qidirish..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    {!loading && (
                        <span className="text-sm text-muted">
                            {filtered.length} ta kuryer topildi
                        </span>
                    )}
                </div>

                {/* holatlar */}
                {loading && (
                    <div className="flex items-center gap-3 rounded-2xl border border-line bg-white px-5 py-4">
                        <div className="h-5 w-5 animate-spin rounded-full border-2 border-brand border-t-transparent" />
                        <p className="text-sm text-muted">
                            Kuryerlar yuklanmoqda... (server uyg'onmoqda, biroz sabr)
                        </p>
                    </div>
                )}
                {error && (
                    <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-600">
                        {error}
                    </div>
                )}
                {!loading && !error && filtered.length === 0 && (
                    <div className="rounded-2xl border border-line bg-white px-5 py-10 text-center text-muted">
                        <div className="mb-2 text-5xl">🔍</div>
                        <p>Kuryer topilmadi.</p>
                    </div>
                )}

                {/* grid */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
        </div>
    )
}

export default Couriers

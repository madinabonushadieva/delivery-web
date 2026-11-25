import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '@mui/material/Button'
import Alert from '@mui/material/Alert'
import Snackbar from '@mui/material/Snackbar'
import { Lock, Plus, RefreshCw, Search, Users } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Skeleton } from '@/components/ui/skeleton'
import { VEHICLES } from '@/lib/vehicles'
import { useAuth } from '../auth.jsx'
import { errorText } from '../api.js'
import {
    getCouriers,
    createCourier,
    updateCourier,
    deleteCourier,
} from '../services/courierService.js'
import PageBanner from '../components/PageBanner.jsx'
import CourierCard from '../components/CourierCard.jsx'
import CourierFormDialog from '../components/CourierFormDialog.jsx'

function Couriers() {
    const { token } = useAuth()
    const [couriers, setCouriers] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [search, setSearch] = useState('')
    const [vehicle, setVehicle] = useState('')
    const [form, setForm] = useState({ open: false, courier: null })
    const [toast, setToast] = useState('')

    const load = useCallback(async () => {
        setError('')
        try {
            setCouriers(await getCouriers())
        } catch (err) {
            setError(errorText(err))
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        load()
    }, [load])

    // CREATE / UPDATE — xatolik formaga qaytadi (formada ko'rsatiladi)
    async function handleSave(values) {
        if (form.courier) {
            await updateCourier(form.courier._id, values)
        } else {
            await createCourier(values)
        }
        const wasEditing = !!form.courier
        setForm({ open: false, courier: null })
        setToast(wasEditing ? 'Kuryer yangilandi' : "Kuryer qo'shildi")
        await load()
    }

    // DELETE — xatolik tasdiq dialogida ko'rsatiladi
    async function handleDelete(id) {
        await deleteCourier(id)
        setCouriers((prev) => prev.filter((c) => c._id !== id))
        setToast("Kuryer o'chirildi")
    }

    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase()
        return couriers.filter(
            (c) =>
                (!q || (c.fullname || '').toLowerCase().includes(q)) &&
                (!vehicle || (c.vehicle || '').toLowerCase() === vehicle)
        )
    }, [couriers, search, vehicle])

    return (
        <div className="min-h-screen bg-cream">
            <PageBanner badge="Jamoa" title="Kuryerlarimiz" text="Yukingizni olib boradigan ishonchli jamoa." />

            <div className="mx-auto max-w-[1200px] px-5 py-10">
                {!token && (
                    <div className="mb-8 flex items-center gap-3 rounded-2xl border border-line bg-white px-5 py-4">
                        <Lock className="size-5 text-brand" />
                        <p className="text-sm text-subtle">
                            Qo'shish, tahrirlash va o'chirish uchun{' '}
                            <Link to="/login" className="font-semibold text-brand hover:underline">
                                tizimga kiring
                            </Link>
                            .
                        </p>
                    </div>
                )}

                <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end">
                    <div className="grid w-full gap-1.5 lg:max-w-[360px]">
                        <Label htmlFor="search">Qidirish</Label>
                        <div className="relative">
                            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-subtle" />
                            <Input
                                id="search"
                                type="search"
                                className="pl-10"
                                placeholder="Ism bo'yicha qidirish..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="grid w-full gap-1.5 sm:max-w-[220px]">
                        <Label htmlFor="vehicle-filter">Transport</Label>
                        <select
                            id="vehicle-filter"
                            value={vehicle}
                            onChange={(e) => setVehicle(e.target.value)}
                            className="h-11 rounded-xl border-2 border-input bg-white px-3 text-[15px] outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/20"
                        >
                            <option value="">Barchasi</option>
                            {VEHICLES.map((v) => (
                                <option key={v.value} value={v.value}>
                                    {v.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="flex flex-1 items-center justify-between gap-4 lg:justify-end">
                        {!loading && !error && (
                            <span className="text-sm text-subtle" aria-live="polite">
                                {filtered.length} ta kuryer topildi
                            </span>
                        )}
                        {token && (
                            <Button
                                variant="contained"
                                startIcon={<Plus className="size-4" />}
                                onClick={() => setForm({ open: true, courier: null })}
                            >
                                Yangi kuryer
                            </Button>
                        )}
                    </div>
                </div>

                {loading && (
                    <>
                        <p className="mb-4 text-sm text-subtle">
                            Kuryerlar yuklanmoqda... (server uyg'onayotgan bo'lishi mumkin, biroz sabr)
                        </p>
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true">
                            {Array.from({ length: 6 }, (_, i) => (
                                <Skeleton key={i} className="h-[210px] rounded-2xl" />
                            ))}
                        </div>
                    </>
                )}

                {error && (
                    <Alert
                        severity="error"
                        className="mb-6"
                        action={
                            <Button
                                color="inherit"
                                size="small"
                                startIcon={<RefreshCw className="size-4" />}
                                onClick={() => {
                                    setLoading(true)
                                    load()
                                }}
                            >
                                Qayta urinish
                            </Button>
                        }
                    >
                        {error}
                    </Alert>
                )}

                {!loading && !error && filtered.length === 0 && (
                    <div className="rounded-2xl border border-line bg-white px-5 py-12 text-center text-subtle">
                        <Users className="mx-auto mb-3 size-10 text-sand" />
                        <p>Kuryer topilmadi.</p>
                    </div>
                )}

                {!loading && (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {filtered.map((c) => (
                            <CourierCard
                                key={c._id}
                                courier={c}
                                onEdit={token ? (courier) => setForm({ open: true, courier }) : undefined}
                                onDelete={token ? handleDelete : undefined}
                            />
                        ))}
                    </div>
                )}
            </div>

            <CourierFormDialog
                open={form.open}
                courier={form.courier}
                onOpenChange={(open) => setForm((f) => ({ ...f, open }))}
                onSubmit={handleSave}
            />

            <Snackbar
                open={!!toast}
                autoHideDuration={3000}
                onClose={() => setToast('')}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            >
                <Alert severity="success" variant="filled" onClose={() => setToast('')}>
                    {toast}
                </Alert>
            </Snackbar>
        </div>
    )
}

export default Couriers

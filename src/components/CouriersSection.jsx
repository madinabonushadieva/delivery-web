import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '@mui/material/Button'
import Alert from '@mui/material/Alert'
import Snackbar from '@mui/material/Snackbar'
import CircularProgress from '@mui/material/CircularProgress'
import { Lock, Plus, RefreshCw, Search, Users } from 'lucide-react'
import { useTranslation, Trans } from 'react-i18next'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { VEHICLES } from '@/lib/vehicles'
import { useAuth } from '../auth.jsx'
import { errorText } from '../api/axios.js'
import {
    getCouriers,
    createCourier,
    updateCourier,
    deleteCourier,
} from '../services/courierService.js'
import PageBanner from './PageBanner.jsx'
import CourierCard from './CourierCard.jsx'
import CourierFormDialog from './CourierFormDialog.jsx'
import ConfirmDialog from './ConfirmDialog.jsx'

function CouriersSection() {
    const { t } = useTranslation()
    const { token } = useAuth()
    const [couriers, setCouriers] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [search, setSearch] = useState('')
    const [vehicle, setVehicle] = useState('')
    const [form, setForm] = useState({ open: false, courier: null })
    const [confirm, setConfirm] = useState(null)
    const [confirmBusy, setConfirmBusy] = useState(false)
    const [confirmError, setConfirmError] = useState('')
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

    async function handleSave(values) {
        if (form.courier) {
            await updateCourier(form.courier._id, values)
        } else {
            await createCourier(values)
        }
        const wasEditing = !!form.courier
        setForm({ open: false, courier: null })
        setToast(wasEditing ? t('couriers.updated') : t('couriers.created'))
        await load()
    }

    async function handleConfirmDelete() {
        if (!confirm) return
        setConfirmBusy(true)
        setConfirmError('')
        try {
            await deleteCourier(confirm._id)
            setCouriers((prev) => prev.filter((c) => c._id !== confirm._id))
            setConfirm(null)
            setToast(t('couriers.deleted'))
        } catch (err) {
            setConfirmError(errorText(err))
        } finally {
            setConfirmBusy(false)
        }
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
        <div>
            <PageBanner
                badge={t('couriers.badge')}
                title={t('couriers.title')}
                text={t('couriers.text')}
            />

            <div className="mx-auto max-w-[1200px] px-5 py-10">
                {!token && (
                    <div className="mb-8 flex items-center gap-3 rounded-2xl border border-line bg-white px-5 py-4">
                        <Lock className="size-5 text-brand" />
                        <p className="text-sm text-subtle">
                            <Trans
                                i18nKey="couriers.loginRequired"
                                components={{
                                    link: <Link to="/login" className="font-semibold text-brand hover:underline" />,
                                }}
                            />
                        </p>
                    </div>
                )}

                <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end">
                    <div className="grid w-full gap-1.5 lg:max-w-[360px]">
                        <Label htmlFor="search">{t('couriers.searchLabel')}</Label>
                        <div className="relative">
                            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-subtle" />
                            <Input
                                id="search"
                                type="search"
                                className="pl-10"
                                placeholder={t('couriers.searchPh')}
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="grid w-full gap-1.5 sm:max-w-[220px]">
                        <Label htmlFor="vehicle-filter">{t('couriers.vehicleFilter')}</Label>
                        <select
                            id="vehicle-filter"
                            value={vehicle}
                            onChange={(e) => setVehicle(e.target.value)}
                            className="h-11 rounded-xl border-2 border-input bg-white px-3 text-[15px] outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/20"
                        >
                            <option value="">{t('couriers.all')}</option>
                            {VEHICLES.map((v) => (
                                <option key={v.value} value={v.value}>
                                    {t(v.labelKey)}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="flex flex-1 items-center justify-between gap-4 lg:justify-end">
                        {!loading && !error && (
                            <span className="text-sm text-subtle" aria-live="polite">
                                {t('couriers.found', { count: filtered.length })}
                            </span>
                        )}
                        {token && (
                            <Button
                                variant="contained"
                                startIcon={<Plus className="size-4" />}
                                onClick={() => setForm({ open: true, courier: null })}
                            >
                                {t('couriers.new')}
                            </Button>
                        )}
                    </div>
                </div>

                {loading && (
                    <div className="flex justify-center py-20" aria-busy="true">
                        <CircularProgress />
                    </div>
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
                                {t('couriers.retry')}
                            </Button>
                        }
                    >
                        {error}
                    </Alert>
                )}

                {!loading && !error && filtered.length === 0 && (
                    <div className="rounded-2xl border border-line bg-white px-5 py-12 text-center text-subtle">
                        <Users className="mx-auto mb-3 size-10 text-sand" />
                        <p>{t('couriers.empty')}</p>
                    </div>
                )}

                {!loading && (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {filtered.map((c) => (
                            <CourierCard
                                key={c._id}
                                courier={c}
                                onEdit={token ? (courier) => setForm({ open: true, courier }) : undefined}
                                onDelete={token ? setConfirm : undefined}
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

            <ConfirmDialog
                open={!!confirm}
                title={t('delete.title')}
                text={
                    confirm ? (
                        <Trans
                            i18nKey="delete.text"
                            values={{ name: confirm.fullname }}
                            components={{ b: <b className="text-ink" /> }}
                        />
                    ) : null
                }
                onConfirm={handleConfirmDelete}
                onClose={() => setConfirm(null)}
                busy={confirmBusy}
                error={confirmError}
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

export default CouriersSection

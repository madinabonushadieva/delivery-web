import { useCallback, useEffect, useMemo, useState } from 'react'
import Button from '@mui/material/Button'
import Alert from '@mui/material/Alert'
import Snackbar from '@mui/material/Snackbar'
import CircularProgress from '@mui/material/CircularProgress'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Paper from '@mui/material/Paper'
import { PackageOpen, Plus, RefreshCw, Search } from 'lucide-react'
import { useTranslation, Trans } from 'react-i18next'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuth } from '../auth.jsx'
import { errorText } from '../api/axios.js'
import {
    getOrders,
    createOrder,
    updateOrder,
    deleteOrder,
} from '../services/orderService.js'
import OrderRow, { ORDER_STATUSES } from './OrderRow.jsx'
import OrderFormDialog from './OrderFormDialog.jsx'
import ConfirmDialog from './ConfirmDialog.jsx'

const STATUS_LABEL_KEY = {
    pending: 'orders.statusPending',
    on_the_way: 'orders.statusOnTheWay',
    delivered: 'orders.statusDelivered',
    cancelled: 'orders.statusCancelled',
}

const HEAD_CELLS = [
    { key: 'customer', label: 'orders.customer' },
    { key: 'address', label: 'orders.address' },
    { key: 'price', label: 'orders.price' },
    { key: 'status', label: 'orders.status' },
    { key: 'isPaid', label: 'orders.paid' },
    { key: 'courier', label: 'orders.courier' },
]

function OrdersSection() {
    const { t } = useTranslation()
    const { token } = useAuth()
    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [form, setForm] = useState({ open: false, order: null })
    const [confirm, setConfirm] = useState(null)
    const [confirmBusy, setConfirmBusy] = useState(false)
    const [confirmError, setConfirmError] = useState('')
    const [toast, setToast] = useState('')
    const [search, setSearch] = useState('')
    const [statusFilter, setStatusFilter] = useState('')

    const load = useCallback(async () => {
        setError('')
        try {
            setOrders(await getOrders())
        } catch (err) {
            setError(errorText(err))
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        load()
    }, [load])

    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase()
        return orders.filter(
            (o) =>
                (!q || (o.customerName || '').toLowerCase().includes(q)) &&
                (!statusFilter || o.status === statusFilter)
        )
    }, [orders, search, statusFilter])

    async function handleSave(values) {
        if (form.order) {
            await updateOrder(form.order._id, values)
        } else {
            await createOrder(values)
        }
        const wasEditing = !!form.order
        setForm({ open: false, order: null })
        setToast(wasEditing ? t('orders.updated') : t('orders.created'))
        await load()
    }

    async function handleConfirmDelete() {
        if (!confirm) return
        setConfirmBusy(true)
        setConfirmError('')
        try {
            await deleteOrder(confirm._id)
            setOrders((prev) => prev.filter((o) => o._id !== confirm._id))
            setConfirm(null)
            setToast(t('orders.deleted'))
        } catch (err) {
            setConfirmError(errorText(err))
        } finally {
            setConfirmBusy(false)
        }
    }

    return (
        <div className="mx-auto max-w-[1200px] px-5 py-10">
            <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end">
                <div className="grid w-full gap-1.5 lg:max-w-[360px]">
                    <Label htmlFor="order-search">{t('orders.searchLabel')}</Label>
                    <div className="relative">
                        <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-subtle" />
                        <Input
                            id="order-search"
                            type="search"
                            className="pl-10"
                            placeholder={t('orders.searchPh')}
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>

                <div className="grid w-full gap-1.5 sm:max-w-[220px]">
                    <Label htmlFor="order-status-filter">{t('orders.filterLabel')}</Label>
                    <select
                        id="order-status-filter"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="h-11 rounded-xl border-2 border-input bg-white px-3 text-[15px] outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/20"
                    >
                        <option value="">{t('orders.all')}</option>
                        {ORDER_STATUSES.map((s) => (
                            <option key={s} value={s}>
                                {t(STATUS_LABEL_KEY[s])}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="flex flex-1 items-center justify-end">
                    {token && (
                        <Button
                            variant="contained"
                            startIcon={<Plus className="size-4" />}
                            onClick={() => setForm({ open: true, order: null })}
                        >
                            {t('orders.new')}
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
                            {t('orders.retry')}
                        </Button>
                    }
                >
                    {error}
                </Alert>
            )}

            {!loading && !error && orders.length === 0 && (
                <div className="rounded-2xl border border-line bg-white px-5 py-12 text-center text-subtle">
                    <PackageOpen className="mx-auto mb-3 size-10 text-sand" />
                    <p>{t('orders.empty')}</p>
                </div>
            )}

            {!loading && !error && orders.length > 0 && filtered.length === 0 && (
                <div className="rounded-2xl border border-line bg-white px-5 py-12 text-center text-subtle">
                    <Search className="mx-auto mb-3 size-10 text-sand" />
                    <p>{t('orders.noResults')}</p>
                </div>
            )}

            {!loading && !error && filtered.length > 0 && (
                <TableContainer
                    component={Paper}
                    elevation={0}
                    className="!rounded-2xl !border !border-line overflow-x-auto"
                    sx={{ maxWidth: '100%', overflowX: 'auto' }}
                >
                    <Table sx={{ minWidth: 860 }} size="medium" aria-label={t('orders.tableLabel')}>
                        <TableHead>
                            <TableRow className="bg-muted">
                                {HEAD_CELLS.map((h) => (
                                    <TableCell key={h.key} sx={{ fontWeight: 700, whiteSpace: 'nowrap' }}>
                                        {t(h.label)}
                                    </TableCell>
                                ))}
                                {token && (
                                    <TableCell align="right" sx={{ fontWeight: 700 }}>
                                        {t('orders.actions')}
                                    </TableCell>
                                )}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {filtered.map((order) => (
                                <OrderRow
                                    key={order._id}
                                    order={order}
                                    onEdit={token ? (o) => setForm({ open: true, order: o }) : undefined}
                                    onDelete={token ? setConfirm : undefined}
                                />
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}

            <OrderFormDialog
                open={form.open}
                order={form.order}
                onOpenChange={(open) => setForm((f) => ({ ...f, open }))}
                onSubmit={handleSave}
            />

            <ConfirmDialog
                open={!!confirm}
                title={t('orders.deleteTitle')}
                text={
                    confirm ? (
                        <Trans
                            i18nKey="orders.deleteText"
                            values={{ name: confirm.customerName }}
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

export default OrdersSection

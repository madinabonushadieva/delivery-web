import { useEffect, useState } from 'react'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import FormControlLabel from '@mui/material/FormControlLabel'
import Switch from '@mui/material/Switch'
import Alert from '@mui/material/Alert'
import CircularProgress from '@mui/material/CircularProgress'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import { useTranslation } from 'react-i18next'
import { errorText } from '../api/axios.js'
import { getCouriers } from '../services/courierService.js'
import { ORDER_STATUSES } from './OrderRow.jsx'

const STATUS_LABEL_KEY = {
    pending: 'orders.statusPending',
    on_the_way: 'orders.statusOnTheWay',
    delivered: 'orders.statusDelivered',
    cancelled: 'orders.statusCancelled',
}

const EMPTY = { customerName: '', address: '', price: '', status: 'pending', isPaid: false, courier: '' }

function toFormValues(order) {
    if (!order) return EMPTY
    return {
        customerName: order.customerName ?? '',
        address: order.address ?? '',
        price: order.price != null ? String(order.price) : '',
        status: order.status ?? 'pending',
        isPaid: !!order.isPaid,
        courier: order.courier?._id ?? '',
    }
}

function validate(v, t) {
    const errors = {}
    if (v.customerName.trim().length < 2) errors.customerName = t('orders.errCustomer')
    if (v.address.trim().length < 3) errors.address = t('orders.errAddress')
    if (v.price === '' || Number(v.price) <= 0) errors.price = t('orders.errPrice')
    return errors
}

function OrderForm({ order, onSubmit, onCancel }) {
    const { t } = useTranslation()
    const [values, setValues] = useState(() => toFormValues(order))
    const [errors, setErrors] = useState({})
    const [serverError, setServerError] = useState('')
    const [busy, setBusy] = useState(false)
    const [couriers, setCouriers] = useState([])
    const [couriersLoading, setCouriersLoading] = useState(false)

    useEffect(() => {
        let active = true
        setCouriersLoading(true)
        getCouriers()
            .then((list) => {
                if (active) setCouriers(list)
            })
            .catch(() => {})
            .finally(() => {
                if (active) setCouriersLoading(false)
            })
        return () => {
            active = false
        }
    }, [])

    const change = (field) => (e) => {
        const val = e.target.value
        setValues((prev) => ({ ...prev, [field]: val }))
        setErrors((prev) => ({ ...prev, [field]: undefined }))
    }

    const togglePaid = (e) => {
        setValues((prev) => ({ ...prev, isPaid: e.target.checked }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        const found = validate(values, t)
        setErrors(found)
        if (Object.keys(found).length) return

        setBusy(true)
        setServerError('')
        const payload = {
            customerName: values.customerName.trim(),
            address: values.address.trim(),
            price: Number(values.price),
            status: values.status,
            isPaid: values.isPaid,
        }
        if (values.courier) payload.courier = values.courier
        try {
            await onSubmit(payload)
        } catch (err) {
            setServerError(errorText(err))
            setBusy(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="grid gap-4">
            <TextField
                label={t('orders.customerLabel')}
                placeholder={t('orders.customerPh')}
                value={values.customerName}
                onChange={change('customerName')}
                error={!!errors.customerName}
                helperText={errors.customerName}
                autoFocus
            />
            <TextField
                label={t('orders.addressLabel')}
                placeholder={t('orders.addressPh')}
                value={values.address}
                onChange={change('address')}
                error={!!errors.address}
                helperText={errors.address}
                multiline
                minRows={2}
            />
            <div className="grid gap-4 sm:grid-cols-2">
                <TextField
                    label={t('orders.priceLabel')}
                    type="number"
                    slotProps={{ htmlInput: { min: 0, step: 'any' } }}
                    value={values.price}
                    onChange={change('price')}
                    error={!!errors.price}
                    helperText={errors.price}
                />
                <TextField
                    select
                    label={t('orders.statusLabel')}
                    value={values.status}
                    onChange={change('status')}
                    slotProps={{ select: { native: true }, inputLabel: { shrink: true } }}
                >
                    {ORDER_STATUSES.map((s) => (
                        <option key={s} value={s}>
                            {t(STATUS_LABEL_KEY[s])}
                        </option>
                    ))}
                </TextField>
            </div>
            <TextField
                select
                label={t('orders.courierLabel')}
                value={values.courier}
                onChange={change('courier')}
                slotProps={{ select: { native: true }, inputLabel: { shrink: true } }}
                helperText={couriersLoading ? t('orders.couriersLoading') : t('orders.selectCourier')}
            >
                <option value="">{t('orders.noCourier')}</option>
                {couriers.map((c) => (
                    <option key={c._id} value={c._id}>
                        {c.fullname}
                    </option>
                ))}
            </TextField>
            <FormControlLabel
                control={<Switch checked={values.isPaid} onChange={togglePaid} color="warning" />}
                label={t('orders.isPaidLabel')}
            />

            {serverError && <Alert severity="error">{serverError}</Alert>}

            <div className="mt-1 flex justify-end gap-3">
                <Button variant="outlined" color="inherit" className="text-subtle" onClick={onCancel} disabled={busy}>
                    {t('actions.cancel')}
                </Button>
                <Button
                    type="submit"
                    variant="contained"
                    disabled={busy}
                    startIcon={busy ? <CircularProgress size={16} color="inherit" /> : null}
                >
                    {order ? t('form.update') : t('form.save')}
                </Button>
            </div>
        </form>
    )
}

function OrderFormDialog({ open, order, onOpenChange, onSubmit }) {
    const { t } = useTranslation()
    return (
        <Dialog open={open} onClose={() => onOpenChange(false)} maxWidth="sm" fullWidth>
            <DialogTitle sx={{ fontWeight: 700, pb: 0 }}>
                {order ? t('orders.editTitle') : t('orders.addTitle')}
            </DialogTitle>
            <DialogContent>
                <p className="mb-4 text-sm text-subtle">
                    {order ? t('orders.editDesc') : t('orders.addDesc')}
                </p>
                <OrderForm
                    key={`${open}-${order?._id || 'new'}`}
                    order={order}
                    onSubmit={onSubmit}
                    onCancel={() => onOpenChange(false)}
                />
            </DialogContent>
        </Dialog>
    )
}

export default OrderFormDialog

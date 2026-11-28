import { useState } from 'react'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import Alert from '@mui/material/Alert'
import CircularProgress from '@mui/material/CircularProgress'
import { useTranslation } from 'react-i18next'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog'
import { VEHICLES } from '@/lib/vehicles'
import { errorText } from '../api.js'

const EMPTY = { fullname: '', email: '', phone: '', vehicle: '' }

function validate(v, t) {
    const errors = {}
    if (v.fullname.trim().length < 2) errors.fullname = t('form.errName')
    if (!/^\S+@\S+\.\S+$/.test(v.email.trim())) errors.email = t('form.errEmail')
    if (!/^\+?[0-9\s()-]{9,17}$/.test(v.phone.trim())) errors.phone = t('form.errPhone')
    if (!v.vehicle) errors.vehicle = t('form.errVehicle')
    return errors
}

function CourierForm({ courier, onSubmit, onCancel }) {
    const { t } = useTranslation()
    const [values, setValues] = useState(() =>
        courier
            ? {
                  fullname: courier.fullname ?? '',
                  email: courier.email ?? '',
                  phone: courier.phone ?? '',
                  vehicle: (courier.vehicle ?? '').toLowerCase(),
              }
            : EMPTY
    )
    const [errors, setErrors] = useState({})
    const [serverError, setServerError] = useState('')
    const [busy, setBusy] = useState(false)

    const change = (field) => (e) => {
        setValues((prev) => ({ ...prev, [field]: e.target.value }))
        setErrors((prev) => ({ ...prev, [field]: undefined }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        const found = validate(values, t)
        setErrors(found)
        if (Object.keys(found).length) return

        setBusy(true)
        setServerError('')
        try {
            await onSubmit({
                fullname: values.fullname.trim(),
                email: values.email.trim(),
                phone: values.phone.trim(),
                vehicle: values.vehicle,
            })
        } catch (err) {
            setServerError(errorText(err))
            setBusy(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="grid gap-4">
            <TextField
                label={t('form.fullname')}
                placeholder={t('form.fullnamePh')}
                value={values.fullname}
                onChange={change('fullname')}
                error={!!errors.fullname}
                helperText={errors.fullname}
                autoFocus
            />
            <TextField
                label={t('form.email')}
                type="email"
                placeholder={t('form.emailPh')}
                value={values.email}
                onChange={change('email')}
                error={!!errors.email}
                helperText={errors.email}
            />
            <TextField
                label={t('form.phone')}
                placeholder={t('form.phonePh')}
                value={values.phone}
                onChange={change('phone')}
                error={!!errors.phone}
                helperText={errors.phone}
            />
            <TextField
                select
                label={t('form.vehicle')}
                value={values.vehicle}
                onChange={change('vehicle')}
                error={!!errors.vehicle}
                helperText={errors.vehicle}
                slotProps={{ select: { native: true }, inputLabel: { shrink: true } }}
            >
                <option value="" disabled>
                    {t('form.selectVehicle')}
                </option>
                {VEHICLES.map((v) => (
                    <option key={v.value} value={v.value}>
                        {t(v.labelKey)}
                    </option>
                ))}
            </TextField>

            {serverError && <Alert severity="error">{serverError}</Alert>}

            <div className="mt-1 flex justify-end gap-3">
                <Button variant="outlined" color="inherit" className="text-subtle" onClick={onCancel} disabled={busy}>
                    {t('form.cancel')}
                </Button>
                <Button
                    type="submit"
                    variant="contained"
                    disabled={busy}
                    startIcon={busy ? <CircularProgress size={16} color="inherit" /> : null}
                >
                    {courier ? t('form.update') : t('form.save')}
                </Button>
            </div>
        </form>
    )
}

function CourierFormDialog({ open, courier, onOpenChange, onSubmit }) {
    const { t } = useTranslation()
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90vh] overflow-y-auto p-6 sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle className="text-lg font-bold text-night">
                        {courier ? t('form.editTitle') : t('form.addTitle')}
                    </DialogTitle>
                    <DialogDescription>
                        {courier ? t('form.editDesc') : t('form.addDesc')}
                    </DialogDescription>
                </DialogHeader>
                <CourierForm
                    courier={courier}
                    onSubmit={onSubmit}
                    onCancel={() => onOpenChange(false)}
                />
            </DialogContent>
        </Dialog>
    )
}

export default CourierFormDialog

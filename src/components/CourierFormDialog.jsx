import { useState } from 'react'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import Alert from '@mui/material/Alert'
import CircularProgress from '@mui/material/CircularProgress'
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

function validate(v) {
    const errors = {}
    if (v.fullname.trim().length < 2) errors.fullname = "Ism kamida 2 ta belgi bo'lsin"
    if (!/^\S+@\S+\.\S+$/.test(v.email.trim())) errors.email = "Email noto'g'ri"
    if (!/^\+?[0-9\s()-]{9,17}$/.test(v.phone.trim())) errors.phone = "Telefon raqami noto'g'ri"
    if (!v.vehicle) errors.vehicle = 'Transport turini tanlang'
    return errors
}

/** Dialog yopilganda DialogContent unmount bo'ladi, shuning uchun forma holati o'zi tozalanadi. */
function CourierForm({ courier, onSubmit, onCancel }) {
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
        const found = validate(values)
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
                label="To'liq ism"
                placeholder="Ism Familiya"
                value={values.fullname}
                onChange={change('fullname')}
                error={!!errors.fullname}
                helperText={errors.fullname}
                autoFocus
            />
            <TextField
                label="Email"
                type="email"
                placeholder="email@example.com"
                value={values.email}
                onChange={change('email')}
                error={!!errors.email}
                helperText={errors.email}
            />
            <TextField
                label="Telefon"
                placeholder="+998 90 000 00 00"
                value={values.phone}
                onChange={change('phone')}
                error={!!errors.phone}
                helperText={errors.phone}
            />
            {/* native select: MUI menyusi dialog fokus-tuzog'i bilan to'qnashmasligi uchun */}
            <TextField
                select
                label="Transport"
                value={values.vehicle}
                onChange={change('vehicle')}
                error={!!errors.vehicle}
                helperText={errors.vehicle}
                slotProps={{ select: { native: true }, inputLabel: { shrink: true } }}
            >
                <option value="" disabled>
                    Transport turini tanlang
                </option>
                {VEHICLES.map((v) => (
                    <option key={v.value} value={v.value}>
                        {v.label}
                    </option>
                ))}
            </TextField>

            {serverError && <Alert severity="error">{serverError}</Alert>}

            <div className="mt-1 flex justify-end gap-3">
                <Button variant="outlined" color="inherit" className="text-subtle" onClick={onCancel} disabled={busy}>
                    Bekor qilish
                </Button>
                <Button
                    type="submit"
                    variant="contained"
                    disabled={busy}
                    startIcon={busy ? <CircularProgress size={16} color="inherit" /> : null}
                >
                    {courier ? 'Yangilash' : "Qo'shish"}
                </Button>
            </div>
        </form>
    )
}

function CourierFormDialog({ open, courier, onOpenChange, onSubmit }) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90vh] overflow-y-auto p-6 sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle className="text-lg font-bold text-night">
                        {courier ? 'Kuryerni tahrirlash' : "Yangi kuryer qo'shish"}
                    </DialogTitle>
                    <DialogDescription>
                        {courier ? "Ma'lumotlarni o'zgartirib, yangilang." : "Barcha maydonlar majburiy."}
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

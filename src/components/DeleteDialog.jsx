import { useState } from 'react'
import Button from '@mui/material/Button'
import Alert from '@mui/material/Alert'
import CircularProgress from '@mui/material/CircularProgress'
import { Trash2 } from 'lucide-react'
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from '@/components/ui/dialog'
import { errorText } from '../api.js'

function DeleteDialog({ courierName, onConfirm }) {
    const [open, setOpen] = useState(false)
    const [busy, setBusy] = useState(false)
    const [error, setError] = useState('')

    const handleOpenChange = (value) => {
        if (busy) return
        setOpen(value)
        if (!value) setError('')
    }

    const handleConfirm = async () => {
        setBusy(true)
        setError('')
        try {
            await onConfirm()
            setOpen(false)
        } catch (err) {
            setError(errorText(err))
        } finally {
            setBusy(false)
        }
    }

    return (
        <>
            <Button
                variant="outlined"
                color="error"
                fullWidth
                size="small"
                startIcon={<Trash2 className="size-4" />}
                onClick={() => setOpen(true)}
            >
                O'chirish
            </Button>

            <Dialog open={open} onOpenChange={handleOpenChange}>
                <DialogContent showCloseButton={false} className="p-6 sm:max-w-sm">
                    <DialogHeader>
                        <div className="mx-auto mb-2 flex size-14 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                            <Trash2 className="size-7" />
                        </div>
                        <DialogTitle className="text-center text-lg font-bold text-night">
                            Kuryerni o'chirish
                        </DialogTitle>
                        <DialogDescription className="text-center">
                            <b className="text-ink">{courierName}</b> ro'yxatdan butunlay o'chiriladi.
                            Bu amalni qaytarib bo'lmaydi.
                        </DialogDescription>
                    </DialogHeader>

                    {error && <Alert severity="error">{error}</Alert>}

                    <DialogFooter className="-mx-6 -mb-6 flex-row justify-center gap-3 rounded-b-2xl px-6 py-4">
                        <Button
                            variant="outlined"
                            color="inherit"
                            className="flex-1 text-subtle"
                            disabled={busy}
                            onClick={() => handleOpenChange(false)}
                        >
                            Bekor qilish
                        </Button>
                        <Button
                            variant="contained"
                            color="error"
                            className="flex-1"
                            disabled={busy}
                            onClick={handleConfirm}
                            startIcon={busy ? <CircularProgress size={16} color="inherit" /> : null}
                        >
                            Ha, o'chirish
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    )
}

export default DeleteDialog

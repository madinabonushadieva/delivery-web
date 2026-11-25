import { useState } from 'react'
import Button from '@mui/material/Button'
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from '@/components/ui/dialog'

function DeleteDialog({ courierName, onConfirm }) {
    const [open, setOpen] = useState(false)

    const handleConfirm = () => {
        setOpen(false)
        onConfirm()
    }

    return (
        <>
            <Button
                variant="outlined"
                fullWidth
                sx={{
                    borderRadius: '10px',
                    fontFamily: 'Poppins, sans-serif',
                    fontWeight: 600,
                    fontSize: '13px',
                    textTransform: 'none',
                    px: 2.5,
                    py: 0.6,
                    color: '#ff6b1a',
                    borderColor: '#ff6b1a',
                    '&:hover': {
                        background: '#ff6b1a',
                        color: '#fff',
                        borderColor: '#ff6b1a',
                    },
                }}
                onClick={() => setOpen(true)}
            >
                O'chirish
            </Button>

            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent showCloseButton={false} className="max-w-sm">
                    <DialogHeader>
                        <div className="mx-auto mb-2 flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-3xl">
                            🗑️
                        </div>
                        <DialogTitle className="text-center text-lg font-bold text-night">
                            Kuryerni o'chirish
                        </DialogTitle>
                        <DialogDescription className="text-center text-sm text-muted">
                            <span className="font-semibold text-ink">{courierName}</span> ni
                            ro'yxatdan o'chirmoqchimisiz? Bu amalni qaytarib bo'lmaydi.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="mt-2 flex-row justify-center gap-3 border-t-0 bg-transparent p-0">
                        <Button
                            variant="outlined"
                            onClick={() => setOpen(false)}
                            sx={{
                                flex: 1,
                                borderRadius: '10px',
                                fontFamily: 'Poppins, sans-serif',
                                fontWeight: 600,
                                fontSize: '14px',
                                textTransform: 'none',
                                py: 1.25,
                                color: '#7a7a90',
                                borderColor: '#f0e4d8',
                                '&:hover': { background: '#f0e4d8', borderColor: '#f0e4d8', color: '#3a3a4f' },
                            }}
                        >
                            Bekor qilish
                        </Button>
                        <Button
                            variant="contained"
                            onClick={handleConfirm}
                            sx={{
                                flex: 1,
                                borderRadius: '10px',
                                fontFamily: 'Poppins, sans-serif',
                                fontWeight: 600,
                                fontSize: '14px',
                                textTransform: 'none',
                                py: 1.25,
                                background: '#e53935',
                                boxShadow: 'none',
                                '&:hover': { background: '#c62828', boxShadow: 'none' },
                            }}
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

import Button from '@mui/material/Button'
import Alert from '@mui/material/Alert'
import CircularProgress from '@mui/material/CircularProgress'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import { Trash2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'

function ConfirmDialog({ open, title, text, onConfirm, onClose, busy = false, error = '' }) {
    const { t } = useTranslation()

    return (
        <Dialog open={open} onClose={busy ? undefined : onClose} maxWidth="xs" fullWidth>
            <DialogTitle sx={{ textAlign: 'center', pt: 4, fontWeight: 700 }}>
                <div className="mx-auto mb-2 flex size-14 items-center justify-center rounded-full bg-red-50 text-red-500">
                    <Trash2 className="size-7" />
                </div>
                {title}
            </DialogTitle>
            <DialogContent sx={{ textAlign: 'center' }}>{text}</DialogContent>

            {error && (
                <DialogContent sx={{ pt: 0 }}>
                    <Alert severity="error">{error}</Alert>
                </DialogContent>
            )}

            <DialogActions sx={{ justifyContent: 'center', gap: 2, px: 3, pb: 3 }}>
                <Button variant="outlined" color="inherit" disabled={busy} onClick={onClose}>
                    {t('actions.cancel')}
                </Button>
                <Button
                    variant="contained"
                    color="error"
                    disabled={busy}
                    onClick={onConfirm}
                    startIcon={busy ? <CircularProgress size={16} color="inherit" /> : null}
                >
                    {t('actions.confirmDelete')}
                </Button>
            </DialogActions>
        </Dialog>
    )
}

export default ConfirmDialog

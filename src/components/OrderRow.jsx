import Chip from '@mui/material/Chip'
import IconButton from '@mui/material/IconButton'
import Tooltip from '@mui/material/Tooltip'
import TableRow from '@mui/material/TableRow'
import TableCell from '@mui/material/TableCell'
import { Pencil, Trash2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export const ORDER_STATUSES = ['pending', 'on_the_way', 'delivered', 'cancelled']

const STATUS_COLOR = {
    pending: 'warning',
    on_the_way: 'info',
    delivered: 'success',
    cancelled: 'error',
}

const STATUS_LABEL_KEY = {
    pending: 'orders.statusPending',
    on_the_way: 'orders.statusOnTheWay',
    delivered: 'orders.statusDelivered',
    cancelled: 'orders.statusCancelled',
}

const LOCALES = { uz: 'uz-UZ', ru: 'ru-RU', en: 'en-US' }

export function formatPrice(value, language) {
    const num = Number(value)
    if (!Number.isFinite(num)) return '—'
    return new Intl.NumberFormat(LOCALES[language] || 'uz-UZ', {
        maximumFractionDigits: 0,
    }).format(num)
}

function OrderRow({ order, onEdit, onDelete }) {
    const { t, i18n } = useTranslation()
    const courier = order.courier || null

    return (
        <TableRow hover>
            <TableCell sx={{ fontWeight: 600, whiteSpace: 'nowrap' }}>
                {order.customerName}
            </TableCell>
            <TableCell sx={{ maxWidth: 260 }}>{order.address}</TableCell>
            <TableCell sx={{ whiteSpace: 'nowrap' }}>
                {formatPrice(order.price, i18n.language)}
            </TableCell>
            <TableCell>
                <Chip
                    size="small"
                    color={STATUS_COLOR[order.status] || 'default'}
                    label={t(STATUS_LABEL_KEY[order.status] || 'orders.statusPending')}
                />
            </TableCell>
            <TableCell>
                <Chip
                    size="small"
                    variant="outlined"
                    color={order.isPaid ? 'success' : 'default'}
                    label={order.isPaid ? t('orders.paidLabel') : t('orders.unpaidLabel')}
                />
            </TableCell>
            <TableCell sx={{ whiteSpace: 'nowrap' }}>
                {courier ? (
                    <span>
                        <span className="block text-[15px]">{courier.fullname}</span>
                        <span className="block text-xs text-subtle">{courier.phone}</span>
                    </span>
                ) : (
                    '—'
                )}
            </TableCell>
            {(onEdit || onDelete) && (
                <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                    {onEdit && (
                        <Tooltip title={t('orders.edit')}>
                            <IconButton size="small" onClick={() => onEdit(order)}>
                                <Pencil className="size-4" />
                            </IconButton>
                        </Tooltip>
                    )}
                    {onDelete && (
                        <Tooltip title={t('orders.delete')}>
                            <IconButton size="small" color="error" onClick={() => onDelete(order)}>
                                <Trash2 className="size-4" />
                            </IconButton>
                        </Tooltip>
                    )}
                </TableCell>
            )}
        </TableRow>
    )
}

export default OrderRow

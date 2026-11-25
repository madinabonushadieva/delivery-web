import { Link } from 'react-router-dom'
import { Bike } from 'lucide-react'
import { cn } from '@/lib/utils'

function Logo({ className, textClassName, to = '/' }) {
    return (
        <Link to={to} className={cn('flex items-center gap-2.5', className)} aria-label="Delivery — bosh sahifa">
            <span className="flex size-9 items-center justify-center rounded-xl bg-brand text-white shadow-md shadow-brand/30">
                <Bike className="size-5" />
            </span>
            <span className={cn('text-xl font-extrabold tracking-tight text-night', textClassName)}>
                Delivery
            </span>
        </Link>
    )
}

export default Logo

import { Link } from 'react-router-dom'
import Button from '@mui/material/Button'

function NotFound() {
    return (
        <section className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-5 text-center">
            <p className="text-7xl font-extrabold text-brand">404</p>
            <h1 className="text-2xl font-bold text-night">Sahifa topilmadi</h1>
            <p className="text-subtle">Siz izlagan sahifa mavjud emas yoki ko'chirilgan.</p>
            <Button variant="contained" component={Link} to="/">
                Bosh sahifaga qaytish
            </Button>
        </section>
    )
}

export default NotFound

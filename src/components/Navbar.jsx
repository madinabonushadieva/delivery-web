import { useState } from 'react'
import { NavLink, Link, useNavigate } from 'react-router-dom'
import Button from '@mui/material/Button'
import { LogOut, Menu, X } from 'lucide-react'
import { useAuth } from '../auth.jsx'
import { cn } from '@/lib/utils'
import Logo from './Logo.jsx'

const links = [
    { to: '/', label: 'Bosh sahifa', end: true },
    { to: '/couriers', label: 'Kuryerlar' },
]

const linkClass = ({ isActive }) =>
    cn('text-[15px] font-medium transition-colors hover:text-brand', isActive ? 'text-brand' : 'text-ink')

function Navbar() {
    const { token, logout } = useAuth()
    const navigate = useNavigate()
    const [open, setOpen] = useState(false)

    const handleLogout = () => {
        logout()
        setOpen(false)
        navigate('/')
    }

    const authButton = token ? (
        <Button variant="outlined" onClick={handleLogout} startIcon={<LogOut className="size-4" />}>
            Chiqish
        </Button>
    ) : (
        <Button variant="contained" component={Link} to="/login" onClick={() => setOpen(false)}>
            Kirish
        </Button>
    )

    return (
        <header className="sticky top-0 z-40 border-b border-line/70 bg-white/85 backdrop-blur-xl">
            <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5">
                <Logo />

                <nav className="hidden items-center gap-8 md:flex" aria-label="Asosiy menyu">
                    {links.map((l) => (
                        <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
                            {l.label}
                        </NavLink>
                    ))}
                </nav>

                <div className="hidden md:flex">{authButton}</div>

                <button
                    type="button"
                    className="cursor-pointer text-night md:hidden"
                    onClick={() => setOpen((o) => !o)}
                    aria-label={open ? 'Menyuni yopish' : 'Menyuni ochish'}
                    aria-expanded={open}
                >
                    {open ? <X className="size-6" /> : <Menu className="size-6" />}
                </button>
            </div>

            {open && (
                <div className="border-t border-line bg-white px-5 pb-5 pt-3 md:hidden">
                    <nav className="flex flex-col gap-3" aria-label="Mobil menyu">
                        {links.map((l) => (
                            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass} onClick={() => setOpen(false)}>
                                {l.label}
                            </NavLink>
                        ))}
                        <div className="mt-1 [&>*]:w-full">{authButton}</div>
                    </nav>
                </div>
            )}
        </header>
    )
}

export default Navbar

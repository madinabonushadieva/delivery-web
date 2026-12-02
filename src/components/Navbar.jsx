import { useState } from 'react'
import { NavLink, Link, useNavigate } from 'react-router-dom'
import Button from '@mui/material/Button'
import { LogOut, Menu, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../auth.jsx'
import { setLanguage } from '../i18n/index.js'
import { cn } from '@/lib/utils'
import Logo from './Logo.jsx'

const LANGS = [
    { code: 'uz', label: "O'z" },
    { code: 'ru', label: 'Ru' },
    { code: 'en', label: 'En' },
]

function LangSwitcher() {
    const { i18n } = useTranslation()
    return (
        <div className="flex items-center gap-1">
            {LANGS.map((l, idx) => (
                <span key={l.code} className="flex items-center gap-1">
                    <button
                        type="button"
                        onClick={() => setLanguage(l.code)}
                        className={cn(
                            'cursor-pointer text-[13px] font-semibold transition-colors',
                            i18n.language === l.code
                                ? 'text-brand'
                                : 'text-muted-foreground hover:text-brand'
                        )}
                        aria-pressed={i18n.language === l.code}
                    >
                        {l.label}
                    </button>
                    {idx < LANGS.length - 1 && (
                        <span className="text-xs text-line">|</span>
                    )}
                </span>
            ))}
        </div>
    )
}

function Navbar() {
    const { t } = useTranslation()
    const { token, logout } = useAuth()
    const navigate = useNavigate()
    const [open, setOpen] = useState(false)

    const handleLogout = () => {
        logout()
        setOpen(false)
        navigate('/')
    }

    const links = [
        { to: '/', label: t('nav.home'), end: true },
        { to: '/couriers', label: t('nav.dashboard') },
    ]

    const linkClass = ({ isActive }) =>
        cn('text-[15px] font-medium transition-colors hover:text-brand', isActive ? 'text-brand' : 'text-ink')

    const authButton = token ? (
        <Button variant="outlined" onClick={handleLogout} startIcon={<LogOut className="size-4" />}>
            {t('nav.logout')}
        </Button>
    ) : (
        <Button variant="contained" component={Link} to="/login" onClick={() => setOpen(false)}>
            {t('nav.login')}
        </Button>
    )

    return (
        <header className="sticky top-0 z-40 border-b border-line/70 bg-white/85 backdrop-blur-xl">
            <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5">
                <Logo />

                <nav className="hidden items-center gap-8 md:flex" aria-label={t('nav.mainMenu')}>
                    {links.map((l) => (
                        <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
                            {l.label}
                        </NavLink>
                    ))}
                </nav>

                <div className="hidden items-center gap-4 md:flex">
                    <LangSwitcher />
                    {authButton}
                </div>

                <button
                    type="button"
                    className="cursor-pointer text-night md:hidden"
                    onClick={() => setOpen((o) => !o)}
                    aria-label={open ? t('nav.menuClose') : t('nav.menuOpen')}
                    aria-expanded={open}
                >
                    {open ? <X className="size-6" /> : <Menu className="size-6" />}
                </button>
            </div>

            {open && (
                <div className="border-t border-line bg-white px-5 pb-5 pt-3 md:hidden">
                    <nav className="flex flex-col gap-3" aria-label={t('nav.mobileMenu')}>
                        {links.map((l) => (
                            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass} onClick={() => setOpen(false)}>
                                {l.label}
                            </NavLink>
                        ))}
                        <div className="mt-2">
                            <LangSwitcher />
                        </div>
                        <div className="mt-1 [&>*]:w-full">{authButton}</div>
                    </nav>
                </div>
            )}
        </header>
    )
}

export default Navbar

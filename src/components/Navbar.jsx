import { useState } from 'react'
import { NavLink, Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth.jsx'
import Button from '@mui/material/Button'

function Navbar() {
    const { token, logout } = useAuth()
    const navigate = useNavigate()
    const [open, setOpen] = useState(false)

    const handleLogout = () => {
        logout()
        navigate('/')
    }

    return (
        <header className="sticky top-0 z-40 border-b border-line/70 bg-white/85 backdrop-blur-xl">
            <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5">

                <Link to="/" className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-xl shadow-md shadow-brand/30">
                        🛵
                    </span>
                    <span className="text-xl font-extrabold tracking-tight text-night">
                        Delivery
                    </span>
                </Link>

                <nav className="hidden items-center gap-8 md:flex">
                    <NavLink
                        to="/"
                        end
                        className={({ isActive }) =>
                            `text-[15px] font-medium transition-colors hover:text-brand ${isActive ? 'text-brand' : 'text-ink'}`
                        }
                    >
                        Bosh sahifa
                    </NavLink>
                    <NavLink
                        to="/couriers"
                        className={({ isActive }) =>
                            `text-[15px] font-medium transition-colors hover:text-brand ${isActive ? 'text-brand' : 'text-ink'}`
                        }
                    >
                        Kuryerlar
                    </NavLink>
                </nav>

                <div className="hidden md:flex">
                    {token ? (
                        <Button
                            variant="outlined"
                            onClick={handleLogout}
                            sx={{
                                borderRadius: '999px',
                                fontFamily: 'Poppins, sans-serif',
                                fontWeight: 600,
                                fontSize: '14px',
                                textTransform: 'none',
                                px: 3,
                                color: '#ff6b1a',
                                borderColor: '#ff6b1a',
                                '&:hover': {
                                    background: '#ff6b1a',
                                    color: '#fff',
                                    borderColor: '#ff6b1a',
                                },
                            }}
                        >
                            Chiqish
                        </Button>
                    ) : (
                        <Button
                            variant="contained"
                            component={Link}
                            to="/login"
                            sx={{
                                borderRadius: '999px',
                                fontFamily: 'Poppins, sans-serif',
                                fontWeight: 600,
                                fontSize: '14px',
                                textTransform: 'none',
                                px: 3.5,
                                background: '#ff6b1a',
                                boxShadow: 'none',
                                '&:hover': { background: '#e55a0d', boxShadow: 'none' },
                            }}
                        >
                            Kirish
                        </Button>
                    )}
                </div>

                <button
                    className="cursor-pointer bg-transparent text-2xl text-night md:hidden"
                    onClick={() => setOpen(!open)}
                    aria-label="Menyu"
                >
                    {open ? '✕' : '☰'}
                </button>
            </div>

            {open && (
                <div className="border-t border-line bg-white px-5 pb-5 pt-3 md:hidden">
                    <nav className="flex flex-col gap-3">
                        <NavLink
                            to="/"
                            end
                            className={({ isActive }) =>
                                `text-[15px] font-medium ${isActive ? 'text-brand' : 'text-ink'}`
                            }
                            onClick={() => setOpen(false)}
                        >
                            Bosh sahifa
                        </NavLink>
                        <NavLink
                            to="/couriers"
                            className={({ isActive }) =>
                                `text-[15px] font-medium ${isActive ? 'text-brand' : 'text-ink'}`
                            }
                            onClick={() => setOpen(false)}
                        >
                            Kuryerlar
                        </NavLink>
                        {token ? (
                            <Button
                                variant="outlined"
                                fullWidth
                                onClick={() => { handleLogout(); setOpen(false) }}
                                sx={{
                                    mt: 1,
                                    borderRadius: '999px',
                                    fontFamily: 'Poppins, sans-serif',
                                    fontWeight: 600,
                                    fontSize: '14px',
                                    textTransform: 'none',
                                    color: '#ff6b1a',
                                    borderColor: '#ff6b1a',
                                    '&:hover': {
                                        background: '#ff6b1a',
                                        color: '#fff',
                                        borderColor: '#ff6b1a',
                                    },
                                }}
                            >
                                Chiqish
                            </Button>
                        ) : (
                            <Button
                                variant="contained"
                                fullWidth
                                component={Link}
                                to="/login"
                                onClick={() => setOpen(false)}
                                sx={{
                                    mt: 1,
                                    borderRadius: '999px',
                                    fontFamily: 'Poppins, sans-serif',
                                    fontWeight: 600,
                                    fontSize: '14px',
                                    textTransform: 'none',
                                    background: '#ff6b1a',
                                    boxShadow: 'none',
                                    '&:hover': { background: '#e55a0d', boxShadow: 'none' },
                                }}
                            >
                                Kirish
                            </Button>
                        )}
                    </nav>
                </div>
            )}
        </header>
    )
}

export default Navbar

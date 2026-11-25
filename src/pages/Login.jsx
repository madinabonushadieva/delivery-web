import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '@mui/material/Button'
import { request } from '../api.js'
import { useAuth } from '../auth.jsx'

function Login() {
    const [isRegister, setIsRegister] = useState(false)
    const [fullname, setFullname] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')
    const [loading, setLoading] = useState(false)

    const { saveToken } = useAuth()
    const navigate = useNavigate()

    const switchMode = () => {
        setIsRegister(!isRegister)
        setError('')
        setSuccess('')
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setSuccess('')
        setLoading(true)
        try {
            if (isRegister) {
                await request('/register', {
                    method: 'POST',
                    body: JSON.stringify({ fullname, email, password }),
                })
                setSuccess("Ro'yxatdan o'tdingiz! Endi tizimga kiring.")
                setIsRegister(false)
                setPassword('')
            } else {
                const data = await request('/login', {
                    method: 'POST',
                    body: JSON.stringify({ email, password }),
                })
                saveToken(data.token)
                navigate('/couriers')
            }
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    const inputCls = 'w-full rounded-xl border-2 border-line bg-cream px-4 py-3.5 font-sans text-[15px] text-ink outline-none transition-colors focus:border-brand'

    return (
        <section className="flex min-h-[calc(100vh-64px)] items-center justify-center bg-cream py-10">
            <div className="w-full max-w-[440px] rounded-3xl bg-white px-8 py-10 shadow-[0_8px_40px_rgba(0,0,0,0.08)]">

                <div className="mb-6 flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand text-2xl shadow-md shadow-brand/30">
                        🛵
                    </div>
                    <div>
                        <h1 className="text-2xl font-extrabold text-night">
                            {isRegister ? "Ro'yxatdan o'tish" : 'Xush kelibsiz'}
                        </h1>
                        <p className="text-sm text-muted">
                            {isRegister
                                ? "Hisob yarating va xizmatdan foydalaning"
                                : "Hisobingizga kiring"
                            }
                        </p>
                    </div>
                </div>

                <form className="space-y-3.5" onSubmit={handleSubmit}>
                    {isRegister && (
                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-ink">
                                To'liq ism
                            </label>
                            <input
                                className={inputCls}
                                type="text"
                                placeholder="Ism Familiya"
                                value={fullname}
                                onChange={(e) => setFullname(e.target.value)}
                                required
                            />
                        </div>
                    )}
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-ink">
                            Email
                        </label>
                        <input
                            className={inputCls}
                            type="email"
                            placeholder="email@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-ink">
                            Parol
                        </label>
                        <input
                            className={inputCls}
                            type="password"
                            placeholder="Kamida 6 belgi"
                            minLength={isRegister ? 6 : undefined}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    {error && (
                        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                            {error}
                        </div>
                    )}
                    {success && (
                        <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                            {success}
                        </div>
                    )}

                    <Button
                        type="submit"
                        variant="contained"
                        fullWidth
                        disabled={loading}
                        sx={{
                            mt: 1,
                            borderRadius: '12px',
                            fontFamily: 'Poppins, sans-serif',
                            fontWeight: 600,
                            fontSize: '15px',
                            textTransform: 'none',
                            py: 1.75,
                            background: '#ff6b1a',
                            boxShadow: '0 4px 16px rgba(255,107,26,0.3)',
                            '&:hover': {
                                background: '#e55a0d',
                                boxShadow: '0 6px 20px rgba(255,107,26,0.4)',
                            },
                            '&.Mui-disabled': { background: '#ffc4a1', color: '#fff' },
                        }}
                    >
                        {loading ? 'Kuting...' : isRegister ? "Ro'yxatdan o'tish" : 'Kirish'}
                    </Button>
                </form>

                <p className="mt-5 text-center text-sm text-muted">
                    {isRegister ? 'Allaqachon hisobingiz bormi?' : "Hisobingiz yo'qmi?"}{' '}
                    <button
                        type="button"
                        onClick={switchMode}
                        className="cursor-pointer bg-transparent font-semibold text-brand hover:text-brand-dark"
                    >
                        {isRegister ? 'Kirish' : "Ro'yxatdan o'tish"}
                    </button>
                </p>
            </div>
        </section>
    )
}

export default Login

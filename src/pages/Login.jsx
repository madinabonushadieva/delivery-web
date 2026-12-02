import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import Alert from '@mui/material/Alert'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import CircularProgress from '@mui/material/CircularProgress'
import { Bike, Eye, EyeOff } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { login, register } from '../services/authService.js'
import { errorText } from '../api/axios.js'
import { useAuth } from '../auth.jsx'

function Login() {
    const { t } = useTranslation()
    const [isRegister, setIsRegister] = useState(false)
    const [fullname, setFullname] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')
    const [loading, setLoading] = useState(false)

    const { token, saveToken } = useAuth()
    const navigate = useNavigate()

    if (token) return <Navigate to="/couriers" replace />

    const switchMode = () => {
        setIsRegister((v) => !v)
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
                await register({ fullname: fullname.trim(), email: email.trim(), password })
                setSuccess(t('login.registered'))
                setIsRegister(false)
                setPassword('')
            } else {
                const data = await login({ email: email.trim(), password })
                saveToken(data.token)
                navigate('/couriers')
            }
        } catch (err) {
            setError(errorText(err))
        } finally {
            setLoading(false)
        }
    }

    return (
        <section className="flex min-h-[calc(100vh-64px)] items-center justify-center bg-cream px-5 py-10">
            <div className="w-full max-w-[440px] rounded-3xl bg-white px-8 py-10 shadow-xl shadow-black/5">
                <div className="mb-6 flex items-center gap-3">
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-brand text-white shadow-md shadow-brand/30">
                        <Bike className="size-6" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-extrabold text-night">
                            {isRegister ? t('login.registerTitle') : t('login.welcome')}
                        </h1>
                        <p className="text-sm text-subtle">
                            {isRegister ? t('login.registerSub') : t('login.welcomeSub')}
                        </p>
                    </div>
                </div>

                <form className="grid gap-4" onSubmit={handleSubmit}>
                    {isRegister && (
                        <TextField
                            label={t('login.fullname')}
                            placeholder={t('login.fullnamePh')}
                            value={fullname}
                            onChange={(e) => setFullname(e.target.value)}
                            required
                            autoComplete="name"
                        />
                    )}
                    <TextField
                        label={t('login.email')}
                        type="email"
                        placeholder={t('login.emailPh')}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        autoComplete="email"
                    />
                    <TextField
                        label={t('login.password')}
                        type={showPassword ? 'text' : 'password'}
                        placeholder={t('login.passwordPh')}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        autoComplete={isRegister ? 'new-password' : 'current-password'}
                        slotProps={{
                            htmlInput: { minLength: isRegister ? 6 : undefined },
                            input: {
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton
                                            edge="end"
                                            size="small"
                                            aria-label={showPassword ? t('login.hidePassword') : t('login.showPassword')}
                                            onClick={() => setShowPassword((s) => !s)}
                                        >
                                            {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            },
                        }}
                    />

                    {error && <Alert severity="error">{error}</Alert>}
                    {success && <Alert severity="success">{success}</Alert>}

                    <Button
                        type="submit"
                        variant="contained"
                        fullWidth
                        size="large"
                        disabled={loading}
                        startIcon={loading ? <CircularProgress size={18} color="inherit" /> : null}
                    >
                        {loading
                            ? t('login.loading')
                            : isRegister
                            ? t('login.registerBtn')
                            : t('login.loginBtn')}
                    </Button>
                </form>

                <p className="mt-5 text-center text-sm text-subtle">
                    {isRegister ? t('login.haveAccount') : t('login.noAccount')}{' '}
                    <button
                        type="button"
                        onClick={switchMode}
                        className="cursor-pointer font-semibold text-brand hover:text-brand-dark"
                    >
                        {isRegister ? t('login.loginBtn') : t('login.registerBtn')}
                    </button>
                </p>
            </div>
        </section>
    )
}

export default Login

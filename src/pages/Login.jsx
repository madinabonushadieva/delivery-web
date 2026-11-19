import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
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
                setSuccess('Ro‘yxatdan o‘tdingiz! Endi tizimga kiring.')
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

    return (
        <section className="section auth-section">
            <div className="auth-card">
                <div className="auth-icon">🛵</div>
                <h1>{isRegister ? 'Ro‘yxatdan o‘tish' : 'Tizimga kirish'}</h1>

                <form onSubmit={handleSubmit}>
                    {isRegister && (
                        <input
                            className="input"
                            type="text"
                            placeholder="To‘liq ism"
                            value={fullname}
                            onChange={(e) => setFullname(e.target.value)}
                            required
                        />
                    )}
                    <input
                        className="input"
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <input
                        className="input"
                        type="password"
                        placeholder="Parol (kamida 6 belgi)"
                        minLength={isRegister ? 6 : undefined}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    {error && <p className="info error">{error}</p>}
                    {success && <p className="info success">{success}</p>}

                    <button className="btn btn-primary btn-block" disabled={loading}>
                        {loading ? 'Kuting...' : isRegister ? 'Ro‘yxatdan o‘tish' : 'Kirish'}
                    </button>
                </form>

                <p className="switch">
                    {isRegister ? 'Akkauntingiz bormi?' : 'Akkauntingiz yo‘qmi?'}{' '}
                    <button type="button" className="link-btn" onClick={switchMode}>
                        {isRegister ? 'Kirish' : 'Ro‘yxatdan o‘tish'}
                    </button>
                </p>
            </div>
        </section>
    )
}

export default Login

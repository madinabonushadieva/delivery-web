import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { AUTH_EXPIRED_EVENT, TOKEN_KEY } from './api.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
    const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY))

    const saveToken = useCallback((t) => {
        localStorage.setItem(TOKEN_KEY, t)
        setToken(t)
    }, [])

    const logout = useCallback(() => {
        localStorage.removeItem(TOKEN_KEY)
        setToken(null)
    }, [])

    // axios interceptor 401 olganda shu hodisani yuboradi
    useEffect(() => {
        window.addEventListener(AUTH_EXPIRED_EVENT, logout)
        return () => window.removeEventListener(AUTH_EXPIRED_EVENT, logout)
    }, [logout])

    const value = useMemo(() => ({ token, saveToken, logout }), [token, saveToken, logout])

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
    const ctx = useContext(AuthContext)
    if (!ctx) throw new Error('useAuth faqat AuthProvider ichida ishlaydi')
    return ctx
}

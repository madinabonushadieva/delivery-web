import axios from 'axios'

export const API_URL = import.meta.env.VITE_API_URL || 'https://delivery-api-c2y8.onrender.com'
export const TOKEN_KEY = 'token'
export const AUTH_EXPIRED_EVENT = 'auth:expired'

/** Loyihadagi yagona HTTP klient (login, register va kuryerlar shu orqali ishlaydi). */
export const http = axios.create({ baseURL: API_URL, timeout: 60000 })

http.interceptors.request.use((config) => {
    const token = localStorage.getItem(TOKEN_KEY)
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
})

http.interceptors.response.use(
    (response) => response,
    (error) => {
        // Token eskirgan bo'lsa — chiqarib yuboramiz (AuthProvider tinglaydi)
        if (error.response?.status === 401 && localStorage.getItem(TOKEN_KEY)) {
            localStorage.removeItem(TOKEN_KEY)
            window.dispatchEvent(new Event(AUTH_EXPIRED_EVENT))
        }
        return Promise.reject(error)
    }
)

/** Backenddan kelgan xatoni odam o'qiy oladigan matnga aylantiradi. */
export function errorText(error) {
    if (!error.response) {
        return error.code === 'ECONNABORTED'
            ? "Server javob bermadi. Birozdan keyin qayta urinib ko'ring."
            : "Serverga ulanib bo'lmadi. Internetni tekshiring."
    }
    const message = error.response.data?.message
    if (Array.isArray(message)) {
        return message.map((m) => (typeof m === 'string' ? m : m.message)).join(', ')
    }
    if (error.response.status === 401) return 'Sessiya tugadi. Qayta kiring.'
    return message || 'Xatolik yuz berdi'
}

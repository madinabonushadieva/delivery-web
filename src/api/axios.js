import axios from 'axios'
import i18n from '../i18n/index.js'

export const API_URL = import.meta.env.VITE_API_URL
export const TOKEN_KEY = 'token'
export const AUTH_EXPIRED_EVENT = 'auth:expired'

export const http = axios.create({ baseURL: API_URL, timeout: 60000 })

http.interceptors.request.use((config) => {
    const token = localStorage.getItem(TOKEN_KEY)
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
})

http.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401 && localStorage.getItem(TOKEN_KEY)) {
            localStorage.removeItem(TOKEN_KEY)
            error.isSessionExpired = true
            window.dispatchEvent(new Event(AUTH_EXPIRED_EVENT))
        }
        return Promise.reject(error)
    }
)

export function errorText(error) {
    if (error?.isSessionExpired) return i18n.t('errors.sessionExpired')

    if (!error.response) {
        return error.code === 'ECONNABORTED'
            ? i18n.t('errors.timeout')
            : i18n.t('errors.network')
    }

    const message = error.response.data?.message
    if (Array.isArray(message)) {
        return message.map((m) => (typeof m === 'string' ? m : m.message)).join(', ')
    }
    if (message) return message

    const status = error.response.status
    if (status === 404) return i18n.t('errors.notFound')
    if (status >= 500) return i18n.t('errors.server')
    return i18n.t('errors.generic')
}

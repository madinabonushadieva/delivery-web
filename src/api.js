export const API = 'https://delivery-api-c2y8.onrender.com'
export function errorText(message) {
    if (Array.isArray(message)) {
        return message.map((m) => m.message).join(', ')
    }
    return message || 'Xatolik yuz berdi'
}

export async function request(path, options = {}) {
    const token = localStorage.getItem('token')
    const res = await fetch(`${API}${path}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...options.headers,
        },
    })
    const data = await res.json().catch(() => ({}))
    if (!res.ok) throw new Error(errorText(data.message))
    return data
}

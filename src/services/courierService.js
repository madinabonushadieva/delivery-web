import axios from 'axios'

const API = 'https://delivery-api-c2y8.onrender.com/couriers'

export const getCouriers = () => {
    return axios.get(API)
}

export const createCourier = (courier) => {
    const token = localStorage.getItem('token')
    return axios.post(API, courier, {
        headers: { Authorization: `Bearer ${token}` },
    })
}

export const updateCourier = (id, courier) => {
    const token = localStorage.getItem('token')
    return axios.put(`${API}/${id}`, courier, {
        headers: { Authorization: `Bearer ${token}` },
    })
}

export const deleteCourier = (id) => {
    const token = localStorage.getItem('token')
    return axios.delete(`${API}/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
    })
}

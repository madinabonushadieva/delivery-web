import { http } from '../api/axios.js'

export const getCouriers = async () => {
    const { data } = await http.get('/couriers')
    return Array.isArray(data) ? data : []
}

export const createCourier = async (courier) => (await http.post('/couriers', courier)).data

export const updateCourier = async (id, courier) =>
    (await http.put(`/couriers/${id}`, courier)).data

export const deleteCourier = async (id) => (await http.delete(`/couriers/${id}`)).data

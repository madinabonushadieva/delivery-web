import { http } from '../api/axios.js'

export const getOrders = async () => {
    const { data } = await http.get('/orders')
    return Array.isArray(data) ? data : []
}

export const createOrder = async (order) => (await http.post('/orders', order)).data

export const updateOrder = async (id, order) =>
    (await http.put(`/orders/${id}`, order)).data

export const deleteOrder = async (id) => (await http.delete(`/orders/${id}`)).data

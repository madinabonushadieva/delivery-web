import { http } from '../api/axios.js'

export const login = async ({ email, password }) =>
    (await http.post('/login', { email, password })).data

export const register = async ({ fullname, email, password }) =>
    (await http.post('/register', { fullname, email, password })).data

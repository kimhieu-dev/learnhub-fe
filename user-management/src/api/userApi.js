import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8080/api/v1',
})

export const getAllUsers = () => api.get('/users')

//fetch
// export async function getAllUsers() {
//   const res = await fetch('http://localhost:8080/api/users')
//   if (!res.ok) throw new Error('Cannot get users')
//   return res.json()
// }

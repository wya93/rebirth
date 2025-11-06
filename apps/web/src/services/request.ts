import axios from 'axios'

export const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 15000,
})

http.interceptors.request.use((config) => {
  // TODO: 从 store 注入 token
  return config
})

http.interceptors.response.use(
  (resp) => resp.data,
  (err) => Promise.reject(err),
)

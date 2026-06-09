import axios from 'axios'

const api = axios.create({
  baseURL: 'https://20.244.56.144/evaluation-service',
})

export default api

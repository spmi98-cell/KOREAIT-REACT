import axios from 'axios'

export const checkId = (userId) =>
  axios.get('/api/v1/users/check-id', { params: { userId } })

export const signup = (data) =>
  axios.post('/api/v1/users/signup', data)

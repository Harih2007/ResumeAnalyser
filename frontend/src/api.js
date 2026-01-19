import axios from 'axios'

// Use environment variable for API URL, fallback to localhost
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'multipart/form-data',
  },
})

export const analyzeResume = async (file, jobRole = 'Data Science') => {
  const formData = new FormData()
  formData.append('file', file)
  formData.append('job_role', jobRole)
  
  const response = await api.post('/analyze', formData)
  return response.data
}

export default api

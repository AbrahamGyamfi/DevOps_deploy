import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const api = {
  async getDeploymentInfo() {
    const response = await axios.get(`${API_BASE_URL}/deployment-info`)
    return response.data
  },

  async getDeployments() {
    const response = await axios.get(`${API_BASE_URL}/deployments`)
    return response.data
  },

  async getMetrics() {
    const response = await axios.get(`${API_BASE_URL}/metrics`)
    return response.data
  },

  async getHealth() {
    const response = await axios.get(`${API_BASE_URL}/health`)
    return response.data
  }
}

export default api

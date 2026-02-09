import axios from 'axios'

const API_URL = 'http://localhost:3000'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

export const employeeApi = {
  async getEmployees() {
    try {
      const response = await api.get('/employees')
      return response.data
    } catch (error) {
      console.error('Error fetching employees:', error)
      throw error
    }
  },

  async getEmployee(id) {
    try {
      const response = await api.get(`/employees/${id}`)
      return response.data
    } catch (error) {
      console.error(`Error fetching employee ${id}:`, error)
      throw error
    }
  },

  async createEmployee(employee) {
    try {
      const { id, ...employeeData } = employee
      const response = await api.post('/employees', {
        ...employeeData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      })
      return response.data
    } catch (error) {
      console.error('Error creating employee:', error)
      throw error
    }
  },

  async updateEmployee(id, updates) {
    try {
      const response = await api.patch(`/employees/${id}`, {
        ...updates,
        updatedAt: new Date().toISOString()
      })
      return response.data
    } catch (error) {
      console.error(`Error updating employee ${id}:`, error)
      throw error
    }
  },

  async archiveEmployee(id) {
    try {
      const current = await this.getEmployee(id)
      const response = await api.patch(`/employees/${id}`, {
        archived: !current.archived,
        updatedAt: new Date().toISOString()
      })
      return response.data
    } catch (error) {
      console.error(`Error archiving employee ${id}:`, error)
      throw error
    }
  },

  async deleteEmployee(id) {
    try {
      const response = await api.delete(`/employees/${id}`)
      return response.data
    } catch (error) {
      console.error(`Error deleting employee ${id}:`, error)
      throw error
    }
  }
}

export default employeeApi
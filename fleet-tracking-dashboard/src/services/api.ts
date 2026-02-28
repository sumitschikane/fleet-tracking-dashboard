import axios, { AxiosInstance } from 'axios';
import { Vehicle, Statistics } from '../types/vehicle';

const BASE_URL = 'https://case-study-26cf.onrender.com';

class VehicleAPI {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: BASE_URL,
      timeout: 10000,
    });
  }

  // Fetch all vehicles
  async getVehicles(): Promise<Vehicle[]> {
    try {
      const response = await this.api.get('/api/vehicles');
      const data = response.data;
      
      // Handle the API response format: { success, data: [], total, timestamp }
      if (data && Array.isArray(data.data)) {
        return data.data;
      } else {
        console.warn('Unexpected response format:', data);
        return [];
      }
    } catch (error) {
      console.error('Error fetching vehicles:', error);
      throw error;
    }
  }

  // Fetch single vehicle by ID
  async getVehicle(id: string): Promise<Vehicle> {
    try {
      const response = await this.api.get(`/api/vehicles/${id}`);
      const data = response.data;
      
      if (data && typeof data === 'object' && data.data) {
        return data.data;
      } else {
        console.warn('Unexpected response format:', data);
        return data;
      }
    } catch (error) {
      console.error(`Error fetching vehicle ${id}:`, error);
      throw error;
    }
  }

  // Fetch vehicles filtered by status
  async getVehiclesByStatus(status: string): Promise<Vehicle[]> {
    try {
      const response = await this.api.get(`/api/vehicles/status/${status}`);
      const data = response.data;
      if (data && Array.isArray(data.data)) {
        return data.data;
      } else {
        console.warn('Unexpected response format:', data);
        return [];
      }
    } catch (error) {
      console.error(`Error fetching vehicles with status ${status}:`, error);
      throw error;
    }
  }

  // Fetch fleet statistics
  async getStatistics(): Promise<Statistics> {
    try {
      const response = await this.api.get('/api/statistics');
      return response.data;
    } catch (error) {
      console.error('Error fetching statistics:', error);
      throw error;
    }
  }
}

const vehicleAPI = new VehicleAPI();
export default vehicleAPI;

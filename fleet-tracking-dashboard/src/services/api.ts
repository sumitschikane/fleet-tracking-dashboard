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
      const data = response.data;

      // expected format: { success: true, data: { total, idle, en_route, delivered, average_speed, timestamp }}
      if (data && data.success && data.data) {
        const d = data.data;
        // map API fields into our local Statistics shape
        const stats: Statistics = {
          total_vehicles: d.total ?? 0,
          in_transit: d.en_route ?? 0,
          idle: d.idle ?? 0,
          delivered: d.delivered ?? 0,
          maintenance: 0, // not provided by endpoint
          average_speed: d.average_speed,
          timestamp: d.timestamp,
        };
        return stats;
      }

      // if API indicated failure, propagate error
      const errMsg = (data && (data.error || data.message)) || 'Unexpected response';
      console.error('Statistics API returned failure', data);
      throw new Error(errMsg);
    } catch (error) {
      console.error('Error fetching statistics:', error);
      throw error;
    }
  }
}

const vehicleAPI = new VehicleAPI();
export default vehicleAPI;

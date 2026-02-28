import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { Vehicle, Statistics } from '../types/vehicle';
import vehicleAPI from '../services/api';
import webSocketService from '../services/websocket';

interface VehicleContextType {
  vehicles: Vehicle[];
  statistics: Statistics | null;
  selectedVehicle: Vehicle | null;
  selectedStatus: string | null;
  loading: boolean;
  error: string | null;
  filteredVehicles: Vehicle[];
  
  // Actions
  fetchVehicles: () => Promise<void>;
  fetchStatistics: () => Promise<void>;
  selectVehicle: (vehicle: Vehicle | null) => void;
  filterByStatus: (status: string | null) => void;
  updateVehicle: (vehicle: Vehicle) => void;
  connectWebSocket: () => Promise<void>;
  disconnectWebSocket: () => void;
}

const VehicleContext = createContext<VehicleContextType | undefined>(undefined);

export const VehicleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [statistics, setStatistics] = useState<Statistics | null>(null);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const filteredVehicles = selectedStatus && selectedStatus !== 'all'
    ? vehicles.filter((v) => v.status === selectedStatus)
    : vehicles;

  const fetchVehicles = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await vehicleAPI.getVehicles();
      // Ensure data is always an array
      const vehicleArray = Array.isArray(data) ? data : [];
      setVehicles(vehicleArray);
    } catch (err) {
      setError('Failed to fetch vehicles');
      console.error(err);
      setVehicles([]); // Set empty array on error
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchStatistics = useCallback(async () => {
    try {
      // Calculate statistics from vehicles array
      const stats: Statistics = {
        total_vehicles: vehicles.length,
        in_transit: 0,
        idle: 0,
        delivered: 0,
        maintenance: 0,
      };

      // Count vehicles by status
      vehicles.forEach((vehicle) => {
        switch (vehicle.status) {
          case 'en_route':
            stats.in_transit++;
            break;
          case 'idle':
            stats.idle++;
            break;
          case 'delivered':
            stats.delivered++;
            break;
          case 'maintenance':
            stats.maintenance++;
            break;
        }
      });

      setStatistics(stats);
    } catch (err) {
      console.error('Failed to calculate statistics:', err);
    }
  }, [vehicles]);

  const selectVehicle = useCallback((vehicle: Vehicle | null) => {
    setSelectedVehicle(vehicle);
  }, []);

  const filterByStatus = useCallback((status: string | null) => {
    setSelectedStatus(status);
  }, []);

  const updateVehicle = useCallback((updatedVehicle: Vehicle) => {
    setVehicles((prevVehicles) => {
      // Ensure prevVehicles is an array
      const vehicleArray = Array.isArray(prevVehicles) ? prevVehicles : [];
      return vehicleArray.map((v) =>
        v.id === updatedVehicle.id ? updatedVehicle : v
      );
    });
    
    // Update selected vehicle if it's the one being updated
    if (selectedVehicle && selectedVehicle.id === updatedVehicle.id) {
      setSelectedVehicle(updatedVehicle);
    }
  }, [selectedVehicle]);

  const connectWebSocket = useCallback(async () => {
    try {
      await webSocketService.connect(
        (data: Vehicle | Vehicle[]) => {
          if (Array.isArray(data)) {
            // If array of vehicles received
            data.forEach((vehicle) => updateVehicle(vehicle));
          } else {
            // If single vehicle received
            updateVehicle(data);
          }
        },
        (error: Event) => {
          setError('WebSocket error');
          console.error('WebSocket error:', error);
        },
        () => {
          console.log('WebSocket connection closed');
        }
      );
    } catch (err) {
      setError('Failed to connect WebSocket');
      console.error('WebSocket connection error:', err);
    }
  }, [updateVehicle]);

  const disconnectWebSocket = useCallback(() => {
    webSocketService.disconnect();
  }, []);

  // Initial fetch on mount
  useEffect(() => {
    fetchVehicles();
    connectWebSocket();

    return () => {
      disconnectWebSocket();
    };
  }, [fetchVehicles, connectWebSocket, disconnectWebSocket]);

  // Recalculate statistics whenever vehicles change
  useEffect(() => {
    fetchStatistics();
  }, [vehicles, fetchStatistics]);

  const value: VehicleContextType = {
    vehicles,
    statistics,
    selectedVehicle,
    selectedStatus,
    loading,
    error,
    filteredVehicles,
    fetchVehicles,
    fetchStatistics,
    selectVehicle,
    filterByStatus,
    updateVehicle,
    connectWebSocket,
    disconnectWebSocket,
  };

  return (
    <VehicleContext.Provider value={value}>
      {children}
    </VehicleContext.Provider>
  );
};

export const useVehicles = () => {
  const context = useContext(VehicleContext);
  if (context === undefined) {
    throw new Error('useVehicles must be used within VehicleProvider');
  }
  return context;
};

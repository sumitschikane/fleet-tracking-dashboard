export interface Vehicle {
  id: string;
  vehicleNumber: string;
  driverName: string;
  driverPhone?: string;
  status: 'en_route' | 'idle' | 'delivered' | 'maintenance';
  speed: number;
  destination: string;
  currentLocation: {
    lat: number;
    lng: number;
  };
  lastUpdated: string;
  estimatedArrival: string | null;
  batteryLevel: number;
  fuelLevel: number;
}

export interface Statistics {
  // fields that we calculate locally or derive from the API
  total_vehicles: number;
  in_transit: number;
  idle: number;
  delivered: number;
  maintenance: number;

  // optional properties returned by the /api/statistics endpoint
  average_speed?: number;
  timestamp?: string;
  on_route?: number;
}

export interface FilterOption {
  status: string;
  count: number;
  label: string;
}

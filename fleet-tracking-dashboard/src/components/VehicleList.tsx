import React from 'react';
import {
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Paper,
  Chip,
  CircularProgress,
  Box,
  Typography,
} from '@mui/material';
import { useVehicles } from '../context/VehicleContext';
import { Vehicle } from '../types/vehicle';

const VehicleList: React.FC = () => {
  const { filteredVehicles, selectedVehicle, selectVehicle, loading } = useVehicles();

  const getStatusColor = (status: string): 'success' | 'warning' | 'error' | 'info' | 'default' => {
    switch (status) {
      case 'en_route':
        return 'info';
      case 'idle':
        return 'warning';
      case 'delivered':
        return 'success';
      case 'maintenance':
        return 'error';
      default:
        return 'default';
    }
  };

  const getStatusLabel = (status: string): string => {
    return status.replace(/_/g, ' ').toUpperCase();
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', p: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  // Ensure filteredVehicles is an array
  const vehicles = Array.isArray(filteredVehicles) ? filteredVehicles : [];

  if (vehicles.length === 0) {
    return (
      <Paper sx={{ p: 3, textAlign: 'center' }}>
        <Typography color="textSecondary">No vehicles found</Typography>
      </Paper>
    );
  }

  return (
    <TableContainer component={Paper} sx={{ height: 'calc(100vh - 220px)', overflowY: 'auto', boxShadow: 'none', border: '1px solid #eee' }}>
      <Table sx={{ minWidth: 650 }} aria-label="vehicles table">
        <TableHead>
          <TableRow sx={{ backgroundColor: '#f9f9f9', borderBottom: '2px solid #eee' }}>
            <TableCell sx={{ fontWeight: 700, color: '#333', fontSize: '0.9rem' }}>Vehicle</TableCell>
            <TableCell sx={{ fontWeight: 700, color: '#333', fontSize: '0.9rem' }}>Driver</TableCell>
            <TableCell sx={{ fontWeight: 700, color: '#333', fontSize: '0.9rem' }}>Status</TableCell>
            <TableCell sx={{ fontWeight: 700, color: '#333', fontSize: '0.9rem' }}>Speed</TableCell>
            <TableCell sx={{ fontWeight: 700, color: '#333', fontSize: '0.9rem' }}>Destination</TableCell>
            <TableCell sx={{ fontWeight: 700, color: '#333', fontSize: '0.9rem' }}>ETA</TableCell>
            <TableCell sx={{ fontWeight: 700, color: '#333', fontSize: '0.9rem' }}>Last Update</TableCell>
            <TableCell sx={{ fontWeight: 700, color: '#333', fontSize: '0.9rem' }}>Location</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {vehicles.map((vehicle: Vehicle) => (
            <TableRow
              key={vehicle.id}
              onClick={() => selectVehicle(vehicle)}
              selected={selectedVehicle?.id === vehicle.id}
              sx={{
                cursor: 'pointer',
                '&:hover': {
                  backgroundColor: '#f9f9f9',
                },
                backgroundColor: selectedVehicle?.id === vehicle.id ? '#e3f2fd' : 'transparent',
              }}
            >
              <TableCell sx={{ fontWeight: 500 }}>
                <span style={{ color: '#2196F3', textDecoration: 'none', fontWeight: 500 }}>
                  {vehicle.vehicleNumber}
                </span>
              </TableCell>
              <TableCell sx={{ fontSize: '0.9rem' }}>{vehicle.driverName}</TableCell>
              <TableCell>
                <Chip
                  label={getStatusLabel(vehicle.status)}
                  color={getStatusColor(vehicle.status)}
                  variant="outlined"
                  size="small"
                />
              </TableCell>
              <TableCell>{vehicle.speed} mph</TableCell>
              <TableCell>{vehicle.destination}</TableCell>
              <TableCell>{vehicle.estimatedArrival ? new Date(vehicle.estimatedArrival).toLocaleString() : '-'}</TableCell>
              <TableCell>{new Date(vehicle.lastUpdated).toLocaleString()}</TableCell>
              <TableCell>{vehicle.currentLocation.lat.toFixed(2)}, {vehicle.currentLocation.lng.toFixed(2)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default VehicleList;

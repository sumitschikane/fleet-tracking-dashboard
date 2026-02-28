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
import './styles.css';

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
      <Box className="loading-container">
        <CircularProgress />
      </Box>
    );
  }

  // Ensure filteredVehicles is an array
  const vehicles = Array.isArray(filteredVehicles) ? filteredVehicles : [];

  if (vehicles.length === 0) {
    return (
      <Paper className="no-data-container">
        <Typography color="textSecondary">No vehicles found</Typography>
      </Paper>
    );
  }

  return (
    <TableContainer component={Paper} className="vehicle-list-container">
      <Table className="vehicle-table">
        <TableHead>
          <TableRow className="vehicle-table-header">
            <TableCell className="table-header-cell">Vehicle</TableCell>
            <TableCell className="table-header-cell">Driver</TableCell>
            <TableCell className="table-header-cell">Status</TableCell>
            <TableCell className="table-header-cell">Speed</TableCell>
            <TableCell className="table-header-cell">Destination</TableCell>
            <TableCell className="table-header-cell">ETA</TableCell>
            <TableCell className="table-header-cell">Last Update</TableCell>
            <TableCell className="table-header-cell">Location</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {vehicles.map((vehicle: Vehicle) => (
            <TableRow
              key={vehicle.id}
              onClick={() => selectVehicle(vehicle)}
              selected={selectedVehicle?.id === vehicle.id}
              className={`vehicle-table-row ${selectedVehicle?.id === vehicle.id ? 'selected' : ''}`}
              sx={{
                '&:hover': {
                  backgroundColor: '#f9f9f9',
                },
              }}
            >
              <TableCell sx={{ fontWeight: 500 }}>
                <span className="vehicle-id-cell">
                  {vehicle.vehicleNumber}
                </span>
              </TableCell>
              <TableCell className="table-cell-normal">{vehicle.driverName}</TableCell>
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

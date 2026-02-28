import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  Button,
  Grid,
  Typography,
  Chip,
  Box,
  LinearProgress,
  CircularProgress,
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import PersonIcon from '@mui/icons-material/Person';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import BatteryFullIcon from '@mui/icons-material/BatteryFull';
import LocalGasStationIcon from '@mui/icons-material/LocalGasStation';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import { useVehicles } from '../context/VehicleContext';
import vehicleAPI from '../services/api';
import { Vehicle } from '../types/vehicle';
import './styles.css';

const VehicleModal: React.FC = () => {
  const { selectedVehicle, selectVehicle } = useVehicles();
  const [vehicleDetails, setVehicleDetails] = useState<Vehicle | null>(null);
  const [loading, setLoading] = useState(false);

  // Fetch vehicle details when modal opens
  useEffect(() => {
    const fetchDetails = async () => {
      if (!selectedVehicle) return;
      setLoading(true);
      try {
        const details = await vehicleAPI.getVehicle(selectedVehicle.id);
        setVehicleDetails(details);
      } catch (error) {
        console.error('Error fetching vehicle details:', error);
        setVehicleDetails(selectedVehicle);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [selectedVehicle]);

  const handleClose = () => {
    selectVehicle(null);
    setVehicleDetails(null);
  };

  if (!selectedVehicle) {
    return null;
  }

  const vehicle = vehicleDetails || selectedVehicle;
  const isDelivered = vehicle.status === 'delivered';

  const getStatusColor = (status: string): 'success' | 'warning' | 'error' | 'info' => {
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
        return 'info';
    }
  };

  const getStatusLabel = (status: string): string => {
    return status.replace(/_/g, ' ').toUpperCase();
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const seconds = date.getSeconds().toString().padStart(2, '0');
    return `${day}/${month}/${year}, ${hours}:${minutes}:${seconds}`;
  };

  // Section component with blue left border
  const Section: React.FC<{
    icon: React.ReactNode;
    label: string;
    children: React.ReactNode;
  }> = ({ icon, label, children }) => (
    <Box className="modal-section">
      <Box className="modal-section-header">
        {icon}
        <Typography className="modal-section-label">
          {label}
        </Typography>
      </Box>
      {children}
    </Box>
  );

  return (
    <Dialog open={Boolean(selectedVehicle)} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogContent sx={{ p: 0 }}>
        {loading ? (
          <Box className="loading-container">
            <CircularProgress />
          </Box>
        ) : (
          <Box>
            {/* Header */}
            <Box className="modal-header">
              <Box className="modal-header-top">
                <Box className="modal-header-flex">
                  <Typography className="modal-vehicle-title">
                    {vehicle.vehicleNumber}
                  </Typography>
                  <Box className="modal-header-info">
                    <PersonIcon sx={{ fontSize: '1rem', color: '#666' }} />
                    <Typography className="modal-driver-info">
                      {vehicle.driverName}
                    </Typography>
                    <Typography className="modal-divider">•</Typography>
                    <Chip
                      label={getStatusLabel(vehicle.status)}
                      color={getStatusColor(vehicle.status)}
                      variant="filled"
                      size="small"
                      sx={{ fontWeight: 600 }}
                    />
                  </Box>
                </Box>
                <Button
                  onClick={handleClose}
                  className="modal-close-button"
                >
                  ✕
                </Button>
              </Box>
            </Box>

            {/* Content Grid */}
            <Box className="modal-content">
              <Grid container spacing={2.5}>
                {/* Row 1 */}
                <Grid item xs={12} sm={6}>
                  <Section
                    icon={
                      isDelivered ? (
                        <CheckCircleIcon className="icon-green" />
                      ) : (
                        <DirectionsCarIcon className="icon-blue" />
                      )
                    }
                    label="STATUS"
                  >
                    <Typography variant="h6" className={`modal-section-value ${isDelivered ? 'delivered' : ''}`}>
                      {getStatusLabel(vehicle.status)}
                    </Typography>
                  </Section>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Section
                    icon={<DirectionsCarIcon className="icon-blue" />}
                    label="CURRENT SPEED"
                  >
                    <Typography variant="h6" className="modal-section-value">
                      {vehicle.speed} mph
                    </Typography>
                  </Section>
                </Grid>

                {/* Row 2 */}
                <Grid item xs={12} sm={6}>
                  <Section
                    icon={<PersonIcon className="icon-blue" />}
                    label="DRIVER"
                  >
                    <Typography className="modal-section-value">
                      {vehicle.driverName}
                    </Typography>
                  </Section>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Section
                    icon={<PhoneIcon className="icon-blue" />}
                    label="PHONE"
                  >
                    <Typography className="modal-section-value">
                      {vehicle.driverPhone}
                    </Typography>
                  </Section>
                </Grid>

                {/* Row 3 */}
                <Grid item xs={12} sm={6}>
                  <Section
                    icon={<LocationOnIcon className="icon-blue" />}
                    label="DESTINATION"
                  >
                    <Typography className="modal-section-value">
                      {vehicle.destination}
                    </Typography>
                  </Section>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Section
                    icon={<LocationOnIcon className="icon-blue" />}
                    label="LOCATION"
                  >
                    <Typography className="modal-section-value">
                      {vehicle.currentLocation.lat.toFixed(6)},
                      <br />
                      {vehicle.currentLocation.lng.toFixed(6)}
                    </Typography>
                  </Section>
                </Grid>

                {/* Row 4 */}
                <Grid item xs={12} sm={6}>
                  <Section
                    icon={<BatteryFullIcon className="icon-blue" />}
                    label="BATTERY LEVEL"
                  >
                    <Typography className="modal-section-value mb-1">
                      {vehicle.batteryLevel}%
                    </Typography>
                    <LinearProgress
                      variant="determinate"
                      value={vehicle.batteryLevel}
                      sx={{
                        height: 6,
                        borderRadius: 3,
                        backgroundColor: '#f0f0f0',
                        '& .MuiLinearProgress-bar': {
                          backgroundColor: vehicle.batteryLevel > 30 ? '#FF6B6B' : '#F44336',
                        },
                      }}
                    />
                  </Section>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Section
                    icon={<LocalGasStationIcon className="icon-blue" />}
                    label="FUEL LEVEL"
                  >
                    <Typography className="modal-section-value mb-1">
                      {vehicle.fuelLevel}%
                    </Typography>
                    <LinearProgress
                      variant="determinate"
                      value={vehicle.fuelLevel}
                      sx={{
                        height: 6,
                        borderRadius: 3,
                        backgroundColor: '#f0f0f0',
                        '& .MuiLinearProgress-bar': {
                          backgroundColor: '#FF9800',
                        },
                      }}
                    />
                  </Section>
                </Grid>

                {/* Row 5 - Full width */}
                <Grid item xs={12}>
                  <Section
                    icon={<AccessTimeIcon className="icon-blue" />}
                    label="LAST UPDATED"
                  >
                    <Typography className="modal-section-value">
                      {formatDate(vehicle.lastUpdated)}
                    </Typography>
                  </Section>
                </Grid>
              </Grid>
            </Box>
          </Box>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default VehicleModal;

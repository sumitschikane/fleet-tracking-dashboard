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
    <Box
      sx={{
        p: 2,
        backgroundColor: '#fff',
        border: '1px solid #eee',
        borderLeft: '4px solid #2196F3',
        borderLeftWidth: '4px',
        borderRadius: 2,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
        {icon}
        <Typography
          sx={{
            fontSize: '0.75rem',
            fontWeight: 600,
            color: '#666',
            letterSpacing: '0.5px',
          }}
        >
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
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', py: 4 }}>
            <CircularProgress />
          </Box>
        ) : (
          <Box>
            {/* Header */}
            <Box sx={{ p: 3, borderBottom: '1px solid #eee', backgroundColor: '#f9f9f9' }}>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 2 }}>
                <Box sx={{ flex: 1 }}>
                  <Typography
                    variant="h5"
                    sx={{ fontWeight: 700, fontSize: '1.8rem', mb: 0.5 }}
                  >
                    {vehicle.vehicleNumber}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <PersonIcon sx={{ fontSize: '1rem', color: '#666' }} />
                    <Typography sx={{ fontSize: '0.9rem', color: '#666' }}>
                      {vehicle.driverName}
                    </Typography>
                    <Typography sx={{ fontSize: '0.9rem', color: '#999' }}>•</Typography>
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
                  sx={{ color: '#999', minWidth: 'auto', fontSize: '1.5rem', p: 0 }}
                >
                  ✕
                </Button>
              </Box>
            </Box>

            {/* Content Grid */}
            <Box sx={{ p: 3 }}>
              <Grid container spacing={2.5}>
                {/* Row 1 */}
                <Grid item xs={12} sm={6}>
                  <Section
                    icon={
                      isDelivered ? (
                        <CheckCircleIcon sx={{ color: '#4CAF50', fontSize: '1.2rem' }} />
                      ) : (
                        <DirectionsCarIcon sx={{ color: '#2196F3', fontSize: '1.2rem' }} />
                      )
                    }
                    label="STATUS"
                  >
                    <Typography variant="h6" sx={{ fontWeight: 700, color: isDelivered ? '#4CAF50' : '#333' }}>
                      {getStatusLabel(vehicle.status)}
                    </Typography>
                  </Section>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Section
                    icon={<DirectionsCarIcon sx={{ color: '#2196F3', fontSize: '1.2rem' }} />}
                    label="CURRENT SPEED"
                  >
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#333' }}>
                      {vehicle.speed} mph
                    </Typography>
                  </Section>
                </Grid>

                {/* Row 2 */}
                <Grid item xs={12} sm={6}>
                  <Section
                    icon={<PersonIcon sx={{ color: '#2196F3', fontSize: '1.2rem' }} />}
                    label="DRIVER"
                  >
                    <Typography sx={{ fontWeight: 600, color: '#333', fontSize: '1rem' }}>
                      {vehicle.driverName}
                    </Typography>
                  </Section>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Section
                    icon={<PhoneIcon sx={{ color: '#2196F3', fontSize: '1.2rem' }} />}
                    label="PHONE"
                  >
                    <Typography sx={{ fontWeight: 600, color: '#333', fontSize: '1rem' }}>
                      {vehicle.driverPhone}
                    </Typography>
                  </Section>
                </Grid>

                {/* Row 3 */}
                <Grid item xs={12} sm={6}>
                  <Section
                    icon={<LocationOnIcon sx={{ color: '#2196F3', fontSize: '1.2rem' }} />}
                    label="DESTINATION"
                  >
                    <Typography sx={{ fontWeight: 600, color: '#333', fontSize: '1rem' }}>
                      {vehicle.destination}
                    </Typography>
                  </Section>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Section
                    icon={<LocationOnIcon sx={{ color: '#2196F3', fontSize: '1.2rem' }} />}
                    label="LOCATION"
                  >
                    <Typography sx={{ fontWeight: 600, color: '#333', fontSize: '1rem' }}>
                      {vehicle.currentLocation.lat.toFixed(6)},
                      <br />
                      {vehicle.currentLocation.lng.toFixed(6)}
                    </Typography>
                  </Section>
                </Grid>

                {/* Row 4 */}
                <Grid item xs={12} sm={6}>
                  <Section
                    icon={<BatteryFullIcon sx={{ color: '#2196F3', fontSize: '1.2rem' }} />}
                    label="BATTERY LEVEL"
                  >
                    <Typography sx={{ fontWeight: 600, color: '#333', fontSize: '1rem', mb: 1 }}>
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
                    icon={<LocalGasStationIcon sx={{ color: '#2196F3', fontSize: '1.2rem' }} />}
                    label="FUEL LEVEL"
                  >
                    <Typography sx={{ fontWeight: 600, color: '#333', fontSize: '1rem', mb: 1 }}>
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
                    icon={<AccessTimeIcon sx={{ color: '#2196F3', fontSize: '1.2rem' }} />}
                    label="LAST UPDATED"
                  >
                    <Typography sx={{ fontWeight: 600, color: '#333', fontSize: '1rem' }}>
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

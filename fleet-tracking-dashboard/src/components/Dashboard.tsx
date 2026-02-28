import React, { useState, useEffect } from 'react';
import { Container, Grid, Paper, Box, Typography, Alert, Chip } from '@mui/material';
import FleetStatistics from './FleetStatistics';
import StatusFilter from './StatusFilter';
import VehicleList from './VehicleList';
import VehicleModal from './VehicleModal';
import { useVehicles } from '../context/VehicleContext';
import webSocketService from '../services/websocket';
import WatchLater from '@mui/icons-material/WatchLater';
import './styles.css';

const Dashboard: React.FC = () => {
  const { vehicles } = useVehicles();
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());
  const [timeAgo, setTimeAgo] = useState<string>('now');

  // Update the time ago string every second
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const diffSeconds = Math.floor((now.getTime() - lastUpdate.getTime()) / 1000);
      
      if (diffSeconds < 60) {
        setTimeAgo(`${diffSeconds}s ago`);
      } else {
        const diffMinutes = Math.floor(diffSeconds / 60);
        setTimeAgo(`${diffMinutes}m ago`);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [lastUpdate]);

  // Update lastUpdate when vehicles change
  useEffect(() => {
    setLastUpdate(new Date());
  }, [vehicles.length]);

  const getNextUpdateTime = () => {
    const nextUpdate = new Date(lastUpdate.getTime() + 3 * 60 * 1000); // 3 minutes
    const now = new Date();
    const diffSeconds = Math.floor((nextUpdate.getTime() - now.getTime()) / 1000);
    return `~${Math.max(0, diffSeconds) > 0 ? Math.floor(diffSeconds / 60) + 'm ' + (diffSeconds % 60) + 's' : '0s'}`;
  };

  return (
    <Container maxWidth="xl" className="dashboard-container">
      {/* Header */}
      <Box className="dashboard-header">
        <Box>
          <Typography variant="h5" className="dashboard-title">
            Fleet Tracking Dashboard
          </Typography>
          <Typography variant="body2" className="text-secondary">
            Real-time vehicle monitoring • LogiNext Case Study
          </Typography>
        </Box>
      </Box>
      {/* Main Content */}
      <Grid container spacing={3} >
        {/* Left Sidebar - Statistics and Filters */}
        <Grid item xs={12} md={3}>
          <StatusFilter />
          <FleetStatistics />
          <Paper className="update-info-paper">
           <Typography variant="caption" color="textSecondary">
              <WatchLater sx={{ fontSize: 16, verticalAlign: 'middle', mr: 0.3 }} /> Updated {timeAgo} • Next update in {getNextUpdateTime()}
            </Typography>
          </Paper>
        </Grid>

        {/* Right Content - Vehicle List */}
        <Grid item xs={12} md={9}>
          <Paper sx={{ p: 3 }}>
            <Box className="vehicle-header">
              <Typography variant="h6" className="vehicle-count-title">
                Vehicles ({vehicles.length})
              </Typography>
              {webSocketService.isConnected() && (
                <Chip
                  label="Live"
                  color="success"
                  variant="outlined"
                  size="small"
                  className="live-badge"
                />
              )}
            </Box>
            <VehicleList />
          </Paper>
        </Grid>
      </Grid>

      {/* Vehicle Detail Modal */}
      <VehicleModal />
    </Container>
  );
};

export default Dashboard;

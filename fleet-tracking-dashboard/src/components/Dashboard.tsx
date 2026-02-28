import React, { useState, useEffect } from 'react';
import { Container, Grid, Paper, Box, Typography, Alert, Chip } from '@mui/material';
import FleetStatistics from './FleetStatistics';
import StatusFilter from './StatusFilter';
import VehicleList from './VehicleList';
import VehicleModal from './VehicleModal';
import { useVehicles } from '../context/VehicleContext';
import webSocketService from '../services/websocket';
import WatchLater from '@mui/icons-material/WatchLater';

const Dashboard: React.FC = () => {
  const { error, vehicles } = useVehicles();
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
    <Container maxWidth="xl" sx={{ pt: 3, pb: 3, backgroundColor: '#fff' }}>
      {/* Header */}
      <Box sx={{ padding: '0 0 16px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid #eee'}}>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            Fleet Tracking Dashboard
          </Typography>
          <Typography variant="body2" color="textSecondary">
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
          <Paper
            sx={{
                p: 2,
                textAlign: 'center',
                backgroundColor: '#f5f5f5',
                borderRadius: 1,
                boxShadow: 'none',
                border: '1px solid #eee',
            }}
          >
           <Typography variant="caption" color="textSecondary">
              <WatchLater sx={{ fontSize: 16, verticalAlign: 'middle', mr: 0.3 }} /> Updated {timeAgo} • Next update in {getNextUpdateTime()}
            </Typography>
          </Paper>
        </Grid>

        {/* Right Content - Vehicle List */}
        <Grid item xs={12} md={9}>
          <Paper sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Vehicles ({vehicles.length})
              </Typography>
              {webSocketService.isConnected() && (
                <Chip
                  label="Live"
                  color="success"
                  variant="outlined"
                  size="small"
                  sx={{ fontWeight: 600, color: '#4CAF50', borderColor: '#4CAF50' }}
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

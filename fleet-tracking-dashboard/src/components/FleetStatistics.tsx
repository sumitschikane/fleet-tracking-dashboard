import React from 'react';
import { Box, Paper, Typography, Grid } from '@mui/material';
import { useVehicles } from '../context/VehicleContext';
import Group from '@mui/icons-material/Group';
import TrendingUp from '@mui/icons-material/TrendingUp';
import Moving from '@mui/icons-material/Moving';
import WatchLater from '@mui/icons-material/WatchLater';


const FleetStatistics: React.FC = () => {
  const { statistics, vehicles } = useVehicles();

  if (!statistics) {
    return <Typography>Loading statistics...</Typography>;
  }

  // Calculate average speed
  const avgSpeed = vehicles.length > 0
    ? Math.round(
        vehicles.reduce((sum, v) => sum + v.speed, 0) / vehicles.length
      )
    : 0;

  const lastUpdateTime = vehicles.length > 0
    ? new Date(vehicles[0]?.lastUpdated || Date.now())
    : new Date();
  const hours = lastUpdateTime.getHours().toString().padStart(2, '0');
  const minutes = lastUpdateTime.getMinutes().toString().padStart(2, '0');
  const seconds = lastUpdateTime.getSeconds().toString().padStart(2, '0');
  const lastUpdateStr = `${hours}:${minutes}:${seconds}`;

  const stats = [
    {
      label: 'TOTAL FLEET',
      value: statistics.total_vehicles,
      icon: <Group sx={{ fontSize: 16, margin: '0 5px 0 0' }} />,
    },
    {
      label: 'AVG SPEED',
      value: avgSpeed,
      unit: 'mph',
      icon: <TrendingUp sx={{ fontSize: 16, margin: '0 5px 0 0' }} />,
    },
    {
      label: 'MOVING',
      value: statistics.in_transit,
      icon: <Moving sx={{ fontSize: 16, margin: '0 5px 0 0' }} />,
    },
    {
      label: 'LAST UPDATE',
      value: lastUpdateStr,
      icon: <WatchLater sx={{ fontSize: 16, margin: '0 5px 0 0' }} />,
    },
  ];

  return (
    <Paper sx={{ p: 2.5, mb: 3, border: '1px solid #eee' }}>
    <Box sx={{ mb: 3 }}>
      <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
        <WatchLater sx={{ fontSize: 16, verticalAlign: 'middle', mr: 0.3 }} />  Fleet Statistics
      </Typography>
      <Grid container spacing={2}>
        {stats.map((stat, index) => (
          <Grid item xs={6} key={index}>
            <Paper
              sx={{
                p: 1,
                textAlign: 'center',
                borderRadius: 2,
                boxShadow: 'none',
                border: '1px solid #eee',
              }}
            >
              <Typography variant="h5" sx={{ fontWeight: 700, color: '#333' }}>
                {stat.value}{stat.unit ? ` ${stat.unit}` : ''}
              </Typography>
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: 4, fontSize: '0.85rem', color: '#666' }}>
                {stat.icon}{stat.label}
              </div>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
    </Paper>
  );
};

export default FleetStatistics;

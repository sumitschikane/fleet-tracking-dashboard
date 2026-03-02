import React from 'react';
import { Box, Paper, Typography, Grid } from '@mui/material';
import { useVehicles } from '../context/VehicleContext';
import Group from '@mui/icons-material/Group';
import TrendingUp from '@mui/icons-material/TrendingUp';
import Moving from '@mui/icons-material/Moving';
import WatchLater from '@mui/icons-material/WatchLater';
import './styles.css';


const FleetStatistics: React.FC = () => {
  const { statistics } = useVehicles();

  if (!statistics) {
    return <Typography>Loading statistics...</Typography>;
  }

  // average speed comes directly from API (optional) or zero if missing
  const avgSpeed =
    typeof statistics.average_speed === 'number'
      ? Math.round(statistics.average_speed)
      : 0;

  // timestamp field should exist; default to empty string
  let lastUpdateStr = '';
  if (statistics.timestamp) {
    const ts = new Date(statistics.timestamp);
    const hours = ts.getHours().toString().padStart(2, '0');
    const minutes = ts.getMinutes().toString().padStart(2, '0');
    const seconds = ts.getSeconds().toString().padStart(2, '0');
    lastUpdateStr = `${hours}:${minutes}:${seconds}`;
  }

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
    <Paper className="fleet-stats-paper">
    <Box sx={{ mb: 3 }}>
      <Typography variant="h6" className="stats-title">
        <WatchLater sx={{ fontSize: 16, verticalAlign: 'middle', mr: 0.3 }} />  Fleet Statistics
      </Typography>
      <Grid container spacing={2}>
        {stats.map((stat, index) => (
          <Grid item xs={6} key={index}>
            <Paper className="stat-card">
              <Typography variant="h5" className="stat-value">
                {stat.value}{stat.unit ? ` ${stat.unit}` : ''}
              </Typography>
              <div className="stat-label">
                {stat.icon}<span>{stat.label}</span>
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

import React, { useMemo } from 'react';
import {
  Box,
  Paper,
  Button,
  Typography,
} from '@mui/material';
import WifiIcon from '@mui/icons-material/Wifi';
import WifiOff from '@mui/icons-material/WifiOff';
import FilterList from '@mui/icons-material/FilterList';
import { useVehicles } from '../context/VehicleContext';

const StatusFilter: React.FC = () => {
  const { vehicles, selectedStatus, filterByStatus, error } = useVehicles();

  // Calculate status counts
  const statusCounts = useMemo(() => {
    const counts: Record<string, number> = {
      all: vehicles.length,
      en_route: 0,
      idle: 0,
      delivered: 0,
      maintenance: 0,
    };

    // Defensive check to ensure vehicles is an array
    if (Array.isArray(vehicles)) {
      vehicles.forEach((vehicle) => {
        if (counts.hasOwnProperty(vehicle.status)) {
          counts[vehicle.status]++;
        }
      });
    }

    return counts;
  }, [vehicles]);

  const statuses = [
    { key: 'all', label: 'All', displayCount: statusCounts.all },
    { key: 'en_route', label: 'En Route', displayCount: statusCounts.en_route },
    { key: 'idle', label: 'Idle', displayCount: statusCounts.idle },
    { key: 'delivered', label: 'Delivered', displayCount: statusCounts.delivered },
  ];

  const isAllSelected = !selectedStatus;

  const getStatusButtonColor = (key: string) => {
    if (key === 'en_route') return '#2196F3';
    if (key === 'delivered') return '#4CAF50';
    return '#9E9E9E';
  };


  // Live updates status button
  const liveStatusButton = error ? (
    <Button variant="outlined" color="error" fullWidth>
        <WifiOff fontSize="small" sx={{ mr: 0.5 }} />
      Live Updates Inactive
    </Button>
  ) : (
    <Button variant="outlined" color="success" fullWidth>
        <WifiIcon fontSize="small" sx={{ mr: 0.5 }} />
      Live Updates Active
    </Button>
  );

  return (
    <Paper sx={{ p: 2.5, mb: 3, border: '1px solid #eee' }}>
      <Box sx={{ mb: 2.5, display: 'flex', alignItems: 'center', gap: 1 }}>
        {liveStatusButton}
      </Box>

      <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2, fontSize: '0.85rem' }}>
        <FilterList fontSize="small" sx={{ mr: 0.5, height: '14px', width: '14px' }} /> Filter by Status
      </Typography>

      <Box sx={{ display: 'flex', flexDirection: 'row', gap: 1, flexWrap: 'wrap' }}>
        {statuses.map((status) => {
          const isSelected = (status.key === 'all' && isAllSelected) || selectedStatus === status.key;
          const btnColor = getStatusButtonColor(status.key);
          return (
            <Button
              key={status.key}
              onClick={() => filterByStatus(selectedStatus === status.key ? null : status.key)}
              variant={isSelected ? 'contained' : 'outlined'}
              size="small"
              sx={{
                flex: '1 1 calc(50% - 8px)', // two buttons per row with gap
                justifyContent: 'space-between',
                textTransform: 'none',
                fontWeight: isSelected ? 600 : 500,
                backgroundColor: isSelected ? '#2196F3' : 'transparent',
                color: isSelected ? 'white' : '#666',
                borderColor: '#ddd',
                '&:hover': {
                  backgroundColor: isSelected ? '#1976D2' : '#f0f0f0',
                },
              }}
            >
              <Box component="span" sx={{ display: 'inline-flex', width: 8, height: 8, borderRadius: '50%', backgroundColor: btnColor, mr: 1, mt: '4px' }} />
              <span>{status.label}</span>
              <span style={{ marginLeft: 'auto', fontWeight: 700 }}>({status.displayCount})</span>
            </Button>
          );
        })}
      </Box>
    </Paper>
  );
};

export default StatusFilter;

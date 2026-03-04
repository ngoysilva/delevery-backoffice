import React from 'react';
import { CircularProgress, Box, Typography } from '@mui/material';

interface CircularProgressWithLabelProps {
  value?: number;
  size?: number;
}

export default function CircularProgressWithLabel({ 
  value = 0, 
  size = 40 
}: CircularProgressWithLabelProps) {
  return (
    <Box sx={{ position: 'relative', display: 'inline-flex' }}>
      <CircularProgress
        variant="determinate"
        value={value}
        size={size}
        sx={{
          color: '#22C55E',
        }}
      />
      <Box
        sx={{
          top: 0,
          left: 0,
          bottom: 0,
          right: 0,
          position: 'absolute',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Typography
          variant="caption"
          component="div"
          sx={{ 
            color: '#22C55E',
            fontSize: '0.7rem',
            fontWeight: 'bold'
          }}
        >
          {`${Math.round(value)}%`}
        </Typography>
      </Box>
    </Box>
  );
}

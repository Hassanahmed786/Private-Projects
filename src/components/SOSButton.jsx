import React from 'react';
import Button from '@mui/material/Button';
import SosIcon from '@mui/icons-material/Sos'; // A more direct and fitting icon

const SOSButton = ({ onClick }) => (
  <Button
    variant="contained"
    color="error"
    size="large"
    startIcon={<SosIcon sx={{ fontSize: '1.2em' }} />} // Slightly larger icon
    onClick={onClick}
    sx={{
      // Use a modern pill shape for a primary, standalone action button
      borderRadius: '50px', 
      fontWeight: 700,
      fontSize: '1.2rem',
      // Adjust padding for the new shape
      px: 5,
      py: 1.5,
      // The color="error" prop now handles the background color from the theme
      // This removes the need for a custom linear-gradient
      textTransform: 'none',
      letterSpacing: '0.5px',
      // The pulsing animation draws the user's eye in an emergency
      animation: 'pulse 2s infinite ease-in-out',
      transition: 'transform 0.2s ease-in-out',
      '&:hover': {
        // A subtle scale effect on hover provides satisfying feedback
        transform: 'scale(1.05)',
      },
      // Keyframes now reference the theme's error color for consistency
      '@keyframes pulse': {
        '0%': {
          boxShadow: (theme) => `0 0 0 0px ${theme.palette.error.main}60`, // 60 is alpha
        },
        '100%': {
          boxShadow: (theme) => `0 0 0 20px ${theme.palette.error.main}00`, // 00 is alpha
        },
      },
    }}
  >
    Emergency SOS
  </Button>
);

export default SOSButton;
import React from 'react';
import { Alert, AlertTitle, Button, Stack } from '@mui/material';

const RiskAlert = ({ riskLevel, onAlert }) => {
  // Continue to render nothing if the risk is low or undefined.
  if (!riskLevel || riskLevel === 'low') {
    return null;
  }

  // Define content based on the risk level. This is cleaner than multiple ternary operators.
  const alertConfig = {
    moderate: {
      severity: 'warning',
      title: 'Moderate Risk Detected',
      message: 'Take care and consider talking to a trusted contact for support.',
      buttonText: 'Notify a Contact',
    },
    high: {
      severity: 'error',
      title: 'High Risk Detected!',
      message: 'Your well-being is the priority. Immediate action is recommended. Please reach out to help now.',
      buttonText: 'Notify Emergency Contact',
    },
  };

  const currentAlert = alertConfig[riskLevel];

  // Render nothing if riskLevel is an unexpected value
  if (!currentAlert) {
    return null;
  }

  return (
    <Alert
      severity={currentAlert.severity}
      variant="filled" // Use 'filled' for better visibility
      sx={{
        width: '100%',
        // Use the theme's border radius for consistency
        borderRadius: (theme) => theme.shape.borderRadius,
      }}
    >
      <AlertTitle sx={{ fontWeight: 700, fontSize: '1.1rem' }}>
        {currentAlert.title}
      </AlertTitle>
      
      <Stack 
        spacing={2} 
        alignItems={{ xs: 'center', sm: 'flex-start' }}
        justifyContent="center"
      >
        {currentAlert.message}
        <Button
          onClick={onAlert}
          variant="contained"
          size="small"
          // Style the button to have high contrast against the alert background
          sx={{
            bgcolor: 'background.paper',
            color: 'text.primary',
            '&:hover': {
              bgcolor: 'grey.200',
            },
          }}
        >
          {currentAlert.buttonText}
        </Button>
      </Stack>
    </Alert>
  );
};

export default RiskAlert;
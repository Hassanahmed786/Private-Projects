import React from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Typography,
  Chip,
} from '@mui/material';

// A simple helper to assign colors to different resource types
const getChipColor = (type) => {
  switch (type?.toLowerCase()) {
    case 'article':
      return 'primary';
    case 'video':
      return 'secondary';
    case 'website':
      return 'info';
    case 'guide':
      return 'success';
    default:
      return 'default';
  }
};

const ResourceLibrary = ({ resources }) => {
  // Display a message if there are no resources to show
  if (!resources || resources.length === 0) {
    return (
      <Typography color="text.secondary" sx={{ textAlign: 'center', py: 4 }}>
        No resources available at the moment. Please check back later.
      </Typography>
    );
  }

  return (
    <Box sx={{ width: '100%' }}>
      <Grid container spacing={3}>
        {resources.map((res, idx) => (
          <Grid item xs={12} sm={6} md={4} key={idx}>
            <Card
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: (theme) => theme.shadows[6], // Use theme shadows on hover
                },
              }}
            >
              <CardContent sx={{ flexGrow: 1 }}>
                <Chip
                  label={res.type || 'Resource'}
                  color={getChipColor(res.type)}
                  size="small"
                  sx={{ mb: 1.5, fontWeight: 600 }}
                />
                <Typography variant="h6" component="h3" gutterBottom>
                  {res.title}
                </Typography>
              </CardContent>
              <CardActions sx={{ px: 2, pb: 2 }}>
                <Button
                  variant="contained"
                  href={res.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  fullWidth
                >
                  Open Resource
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default ResourceLibrary;
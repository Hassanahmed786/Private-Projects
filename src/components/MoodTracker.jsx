import React, { useState } from 'react';
import {
  Box,
  Stack,
  TextField,
  Button,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';

// Define mood options for easy mapping and styling.
// This approach is cleaner than hardcoding values in JSX.
const moodOptions = [
  { value: 'happy', label: 'Happy', emoji: '😊', color: 'success.light' },
  { value: 'neutral', label: 'Neutral', emoji: '😐', color: 'grey.400' },
  { value: 'sad', label: 'Sad', emoji: '😢', color: 'info.light' },
  { value: 'anxious', label: 'Anxious', emoji: '😰', color: 'warning.light' },
  { value: 'angry', label: 'Angry', emoji: '😡', color: 'error.light' },
];

const MoodTracker = ({ onLog }) => {
  const [mood, setMood] = useState(null); // Use null for the unselected state
  const [note, setNote] = useState('');

  // Handler for the ToggleButtonGroup
  const handleMoodChange = (event, newMood) => {
    // Allows deselecting by clicking the same button again
    if (newMood !== null) {
      setMood(newMood);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mood) {
      onLog({ mood, note, date: new Date().toISOString() });
      setMood(null); // Reset to unselected state
      setNote('');
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{ width: '100%' }}
    >
      <Stack spacing={3}>
        <Typography variant="body1" color="text.secondary" sx={{ textAlign: 'center' }}>
          How are you feeling right now?
        </Typography>

        {/* Interactive Mood Selection */}
        <ToggleButtonGroup
          value={mood}
          exclusive
          onChange={handleMoodChange}
          aria-label="Mood selection"
          fullWidth
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr 1fr', sm: 'repeat(5, 1fr)' }, // Responsive grid
            gap: 1,
          }}
        >
          {moodOptions.map((option) => (
            <ToggleButton
              key={option.value}
              value={option.value}
              aria-label={option.label}
              sx={{
                p: 1.5,
                flexDirection: 'column',
                height: 'auto',
                textTransform: 'none',
                borderRadius: '12px !important', // Ensure consistent border radius
                border: '1px solid',
                borderColor: 'divider',
                '&.Mui-selected, &.Mui-selected:hover': {
                  bgcolor: option.color,
                  color: 'black',
                  borderColor: 'transparent',
                },
              }}
            >
              <Typography variant="h5">{option.emoji}</Typography>
              <Typography variant="caption">{option.label}</Typography>
            </ToggleButton>
          ))}
        </ToggleButtonGroup>

        {/* Optional Note Field */}
        <TextField
          label="Add a note (optional)"
          variant="outlined"
          fullWidth
          multiline
          rows={2}
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />

        {/* Submit Button */}
        <Button
          type="submit"
          variant="contained"
          color="primary"
          size="large"
          disabled={!mood} // Button is disabled until a mood is selected
          sx={{ fontWeight: 600, py: 1.5 }}
        >
          Log Mood
        </Button>
      </Stack>
    </Box>
  );
};

export default MoodTracker;
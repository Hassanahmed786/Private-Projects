import React, { useState, useEffect, useRef } from 'react';
import { Box, Stack, TextField, IconButton, Paper, Typography } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';

const Chatbot = ({ onSend, messages }) => {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  // Function to handle sending a message
  const handleSend = () => {
    if (input.trim()) {
      onSend(input);
      setInput('');
    }
  };

  // Automatically scroll to the latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // A component for individual message bubbles for cleaner mapping
  const MessageBubble = ({ msg }) => (
    <Box
      sx={{
        display: 'flex',
        justifyContent: msg.user ? 'flex-end' : 'flex-start',
        mb: 1.5,
      }}
    >
      <Paper
        variant="elevation"
        elevation={2}
        sx={{
          p: '10px 16px',
          borderRadius: msg.user ? '20px 20px 4px 20px' : '20px 20px 20px 4px',
          maxWidth: '80%',
          wordBreak: 'break-word',
          bgcolor: msg.user ? 'primary.main' : 'background.paper',
          color: msg.user ? 'primary.contrastText' : 'text.primary',
          boxShadow: '0px 2px 8px rgba(0,0,0,0.08)'
        }}
      >
        <Typography variant="body1">{msg.text}</Typography>
      </Paper>
    </Box>
  );

  return (
    // Main container using Stack for easy vertical layout
    <Stack sx={{ height: { xs: 300, md: 350 }, width: '100%' }}>
      {/* Message display area */}
      <Box
        sx={{
          flexGrow: 1,
          overflowY: 'auto',
          p: 2,
          // Custom scrollbar for a cleaner look
          '&::-webkit-scrollbar': {
            width: '6px',
          },
          '&::-webkit-scrollbar-track': {
            background: '#f1f1f1',
            borderRadius: '10px',
          },
          '&::-webkit-scrollbar-thumb': {
            background: '#ccc',
            borderRadius: '10px',
          },
          '&::-webkit-scrollbar-thumb:hover': {
            background: '#aaa',
          },
        }}
      >
        {messages.map((msg, idx) => (
          <MessageBubble key={idx} msg={msg} />
        ))}
        <div ref={messagesEndRef} />
      </Box>

      {/* Input area */}
      <Box sx={{ p: 1.5, borderTop: '1px solid', borderColor: 'divider' }}>
        <Stack direction="row" spacing={1} alignItems="center">
          <TextField
            fullWidth
            size="small"
            variant="outlined"
            placeholder="Type your message…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '25px',
              },
            }}
          />
          <IconButton color="primary" onClick={handleSend} disabled={!input.trim()}>
            <SendIcon />
          </IconButton>
        </Stack>
      </Box>
    </Stack>
  );
};

export default Chatbot;
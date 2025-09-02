import React, { useState, useEffect } from 'react';
import {
  createTheme,
  ThemeProvider,
  CssBaseline,
  Dialog,
  DialogTitle,
  DialogContent,
  Button,
  TextField,
  Typography,
  Paper,
  Container,
  Grid,
  Box,
  Stack,
  MenuItem,
} from '@mui/material';
import {
  WbSunny,
  ChatBubble,
  LibraryBooks,
  Forum,
  NotificationsActive,
  Assessment,
  AccountCircle,
  Favorite,
} from '@mui/icons-material';

// --- (Ensure these paths are correct for your project) ---
import SOSButton from './components/SOSButton';
import MoodTracker from './components/MoodTracker';
import Chatbot from './components/Chatbot';
import ResourceLibrary from './components/ResourceLibrary';
import RiskAlert from './components/RiskAlert';
import CommunityForum from './community/CommunityForum';
import { sendSOS, analyzeSentiment, notifyEmergencyContact } from './services/services';
import { getMoodLogs, addMoodLog, getResources } from './services/api';

// --- Dynamic Greeting ---
const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning,";
  if (hour < 18) return "Good Afternoon,";
  return "Good Evening,";
};

// --- Modern "Glassmorphism" Theme ---
const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#3A8DFF' },
    secondary: { main: '#00C49A' },
    background: { default: '#F4F7FA', paper: 'rgba(255, 255, 255, 0.7)' },
    text: { primary: '#1A2027', secondary: '#4A5568' },
  },
  typography: {
    fontFamily: "'Inter', sans-serif",
    h1: { fontWeight: 700, fontSize: '3.5rem' },
    h2: { fontWeight: 700, fontSize: '2.5rem' },
    h5: { fontWeight: 600 },
  },
  shape: { borderRadius: 16 },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          backdropFilter: 'blur(10px)',
          boxShadow: '0px 8px 32px rgba(0, 0, 0, 0.1)',
          border: '1px solid rgba(255, 255, 255, 0.18)',
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 24,
          backgroundColor: 'rgba(255, 255, 255, 0.85)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { textTransform: 'none', fontWeight: 600, padding: '10px 20px' },
      },
    },
  },
});

// --- Reusable Feature Card Component ---
const FeatureCard = ({ icon, title, children, sx = {} }) => (
  <Paper
    sx={{
      p: { xs: 2, md: 3 },
      height: '100%',
      ...sx,
    }}
  >
    <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
      {icon}
      <Typography variant="h5" color="text.primary">
        {title}
      </Typography>
    </Stack>
    {children}
  </Paper>
);

// --- Main App Component ---
function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [showAssessment, setShowAssessment] = useState(false);
  const [assessmentAnswers, setAssessmentAnswers] = useState({ q1: '', q2: '', q3: '' });
  const [assessmentResult, setAssessmentResult] = useState('');
  const [showProfile, setShowProfile] = useState(false);
  const [moodLogs, setMoodLogs] = useState([]);
  const [chatMessages, setChatMessages] = useState([{ text: 'Hello! How can I support you today?', user: false }]);
  const [riskLevel, setRiskLevel] = useState('low');
  const [resources, setResources] = useState([]);

  useEffect(() => {
    // Mock API calls for demonstration if they don't exist
    (getMoodLogs || (() => Promise.resolve([])))().then(setMoodLogs);
    (getResources || (() => Promise.resolve([])))().then(setResources);
  }, []);

  const handleAssessmentChange = (e) => setAssessmentAnswers({ ...assessmentAnswers, [e.target.name]: e.target.value });

  const handleAssessmentSubmit = () => {
    let score = 0;
    if (assessmentAnswers.q1 === 'yes') score++;
    if (assessmentAnswers.q2 === 'yes') score++;
    if (assessmentAnswers.q3 === 'no') score++;
    if (score === 0) setAssessmentResult('Low risk detected. It’s great that you’re managing well.');
    else if (score === 1) setAssessmentResult('Moderate risk detected. Consider talking to a trusted friend.');
    else setAssessmentResult('High risk detected. Please use the SOS button or contact a helpline immediately.');
    
    setTimeout(() => {
      setShowAssessment(false);
      setAssessmentResult('');
    }, 6000);
  };

  const handleSOS = () => (sendSOS || (() => console.log('SOS')))();
  const handleMoodLog = async (log) => {
    await (addMoodLog || (() => Promise.resolve()))(log);
    const logs = await (getMoodLogs || (() => Promise.resolve([])))();
    setMoodLogs(logs);
  };
  const handleAlert = () => (notifyEmergencyContact || (() => console.log('Notifying contact...')))();

  const handleSendMessage = async (text) => {
    setChatMessages(prev => [...prev, { text, user: true }]);
    setTimeout(async () => {
      const risk = await (analyzeSentiment || (() => Promise.resolve('low')))(text);
      setRiskLevel(risk);
      let aiResponse = 'Thank you for sharing. I am here to listen.';
      if (risk === 'high') aiResponse = 'I sense this is very difficult. Please know that immediate help is available. Consider using the SOS button.';
      else if (risk === 'moderate') aiResponse = 'It sounds like you are facing challenges. Remember to be kind to yourself.';
      setChatMessages(prev => [...prev, { text: aiResponse, user: false }]);
    }, 500);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{
        minHeight: '100vh',
        width: '100%',
        background: 'linear-gradient(135deg, #6DD5FA 0%, #B6E3F1 50%, #FFDDE1 100%)',
        overflowX: 'hidden'
      }}>
        
        <Dialog open={showWelcome} onClose={() => setShowWelcome(false)} maxWidth="sm" fullWidth>
          <DialogTitle sx={{ textAlign: 'center', fontSize: '2rem' }}>Welcome to Rahma</DialogTitle>
          <DialogContent sx={{ textAlign: 'center' }}>
            <Typography variant="h6" color="text.secondary" gutterBottom>Your safe space for mental wellness.</Typography>
            <Typography sx={{ my: 2 }}>This is a private and secure companion to support you on your journey. Let's begin.</Typography>
            <Button variant="contained" onClick={() => setShowWelcome(false)} sx={{ mt: 2 }}>Get Started</Button>
          </DialogContent>
        </Dialog>

        <Dialog open={showAssessment} onClose={() => setShowAssessment(false)} maxWidth="sm" fullWidth>
          <DialogTitle>Quick Self-Assessment</DialogTitle>
          <DialogContent>
            <Typography sx={{ mb: 3 }}>Answer these questions honestly to check in with yourself.</Typography>
            <TextField select label="Have you felt hopeless recently?" name="q1" value={assessmentAnswers.q1} onChange={handleAssessmentChange} fullWidth sx={{ mb: 2 }}>
              <MenuItem value="yes">Yes</MenuItem>
              <MenuItem value="no">No</MenuItem>
            </TextField>
            <TextField select label="Are you struggling to find joy in things?" name="q2" value={assessmentAnswers.q2} onChange={handleAssessmentChange} fullWidth sx={{ mb: 2 }}>
              <MenuItem value="yes">Yes</MenuItem>
              <MenuItem value="no">No</MenuItem>
            </TextField>
            <TextField select label="Do you feel safe right now?" name="q3" value={assessmentAnswers.q3} onChange={handleAssessmentChange} fullWidth sx={{ mb: 2 }}>
              <MenuItem value="yes">Yes</MenuItem>
              <MenuItem value="no">No</MenuItem>
            </TextField>
            <Button variant="contained" onClick={handleAssessmentSubmit} sx={{ mt: 2 }}>Submit</Button>
            {assessmentResult && <Typography sx={{ mt: 2, p: 2, borderRadius: 2, background: '#EBF4FF', color: 'primary.main' }}>{assessmentResult}</Typography>}
          </DialogContent>
        </Dialog>

        <Dialog open={showProfile} onClose={() => setShowProfile(false)} maxWidth="sm" fullWidth>
           <DialogTitle>Your Profile & Progress</DialogTitle>
           <DialogContent>
             <Typography>You’ve logged your mood for <strong>{moodLogs.length}</strong> day(s). Keep up the great work!</Typography>
             <Box sx={{ mt: 2, maxHeight: 200, overflowY: 'auto', p: 1 }}>
               {moodLogs.length > 0 ? moodLogs.map((log, idx) => (
                 <Typography key={idx} sx={{mb: 1}}><strong>{new Date(log.date).toLocaleDateString()}</strong>: {log.mood} {log.note && `- "${log.note}"`}</Typography>
               )) : <Typography>No logs yet. Start by tracking your mood today!</Typography>}
             </Box>
           </DialogContent>
        </Dialog>

        <Container maxWidth={false} sx={{ px: { xs: 2, md: 4 }, py: { xs: 3, md: 6 } }}>
          <Box sx={{ textAlign: 'center', mb: { xs: 4, md: 6 } }}>
            <Typography variant="h2" color="text.secondary">{getGreeting()}</Typography>
            <Typography variant="h1" color="text.primary" sx={{ letterSpacing: '1px' }}>Welcome to Rahma</Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center" sx={{ mt: 4 }}>
              <Button variant="contained" onClick={() => setShowAssessment(true)} startIcon={<Assessment />}>
                Daily Check-in
              </Button>
              <Button variant="outlined" onClick={() => setShowProfile(true)} startIcon={<AccountCircle />} sx={{ bgcolor: 'background.paper' }}>
                My Progress
              </Button>
            </Stack>
          </Box>

          <Stack spacing={4} sx={{ mb: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'center', background: 'transparent', boxShadow: 'none', p: 0 }}>
              <SOSButton onClick={handleSOS} />
            </Box>
            <RiskAlert riskLevel={riskLevel} onAlert={handleAlert} />
          </Stack>

          <Grid container spacing={{ xs: 2, md: 4 }}>
            <Grid item xs={12} md={8}>
              <Stack spacing={{ xs: 2, md: 4 }} sx={{ height: '100%' }}>
                <FeatureCard sx={{ flexGrow: 1 }} icon={<ChatBubble color="primary" />} title="AI Companion Chat">
                  <Chatbot onSend={handleSendMessage} messages={chatMessages} />
                </FeatureCard>
                <FeatureCard sx={{ flexGrow: 1 }} icon={<LibraryBooks color="secondary" />} title="Resource Library">
                  <ResourceLibrary resources={resources} />
                </FeatureCard>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack spacing={{ xs: 2, md: 4 }} sx={{ height: '100%' }}>
                <FeatureCard sx={{ flexGrow: 1 }} icon={<WbSunny color="secondary" />} title="Daily Mood Log">
                  <MoodTracker onLog={handleMoodLog} />
                </FeatureCard>
                <FeatureCard sx={{ flexGrow: 1 }} icon={<Forum color="primary" />} title="Community Forum">
                  <CommunityForum />
                </FeatureCard>
              </Stack>
            </Grid>
          </Grid>
          
          <Box component="footer" sx={{ textAlign: 'center', py: 5, mt: 5 }}>
            <Typography variant="body2" color="text.secondary">
              <Favorite sx={{ color: '#FF3A8D', fontSize: 16, verticalAlign: 'middle', mr: 0.5 }} /> Made with compassion for you.
            </Typography>
          </Box>
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;
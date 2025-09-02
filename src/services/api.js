import axios from 'axios';

const API_BASE = 'http://localhost:8000/api';

// SOS/Emergency
export const sendSOS = async (location) => {
  return axios.post(`${API_BASE}/sos`, { location });
};

// Sentiment Analysis (AI)
export const analyzeSentiment = async (text) => {
  const res = await axios.post(`${API_BASE}/sentiment`, { text });
  return res.data.risk || 'low';
};

// Mood Logs
export const getMoodLogs = async () => {
  const res = await axios.get(`${API_BASE}/mood-logs`);
  return res.data;
};
export const addMoodLog = async (log) => {
  const res = await axios.post(`${API_BASE}/mood-logs`, log);
  return res.data;
};

// Resources
export const getResources = async () => {
  const res = await axios.get(`${API_BASE}/resources`);
  return res.data;
};

// Emergency Contact Notification
export const notifyEmergencyContact = async () => {
  return axios.post(`${API_BASE}/notify`);
};

// Community Forum
export const getPosts = async () => {
  const res = await axios.get(`${API_BASE}/community/posts`);
  return res.data;
};
export const addPost = async (post) => {
  const res = await axios.post(`${API_BASE}/community/posts`, post);
  return res.data;
};

// Self-Assessment
export const submitAssessment = async (answers) => {
  const res = await axios.post(`${API_BASE}/assessment`, answers);
  return res.data;
};

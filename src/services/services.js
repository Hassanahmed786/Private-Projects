// Placeholder for AI, emergency, and notification services

export const sendSOS = (location) => {
  // Integrate with Azure backend to send SOS
  alert('SOS sent! Location: ' + location);
};

export const analyzeSentiment = async (text) => {
  // Integrate with Azure Cognitive Services
  // Return 'low', 'moderate', or 'high' risk
  if (text.includes('help')) return 'high';
  return 'low';
};

export const getResources = () => [
  { title: 'Coping with Anxiety', type: 'Article', link: '#' },
  { title: 'Guided Meditation', type: 'Video', link: '#' },
  { title: 'Understanding Depression', type: 'Podcast', link: '#' },
];

export const notifyEmergencyContact = () => {
  alert('Emergency contact notified!');
};

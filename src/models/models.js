// Example model for mood log
export const MoodLog = {
  mood: '', // happy, sad, anxious, etc.
  note: '',
  date: '', // ISO string
};

// Example model for resources
export const Resource = {
  title: '',
  type: '', // article, video, podcast, etc.
  link: '',
};

// Example model for chat messages
export const ChatMessage = {
  text: '',
  user: false, // true if user, false if bot
};

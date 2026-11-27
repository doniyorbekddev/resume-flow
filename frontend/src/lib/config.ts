export const APP_CONFIG = {
  name: process.env.NEXT_PUBLIC_APP_NAME || 'ResumeFlow',
  apiUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api',
} as const;

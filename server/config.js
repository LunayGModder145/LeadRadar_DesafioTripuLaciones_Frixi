import 'dotenv/config';

export const config = {
  port: process.env.PORT || 3000,
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  dataApiUrl: process.env.DATA_API_URL,
  dataApiKey: process.env.DATA_API_KEY,
};

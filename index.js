import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import aiRoutes from './routes/ai.routes.js';
import tripRoutes from './routes/trips.routes.js';
import { connectDB } from './config/database.js';

dotenv.config();
const app = express();

const configuredOrigins = (process.env.CORS_ORIGIN ?? '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

const isAllowedOrigin = (origin, callback) => {
  const isLocalDevelopmentOrigin =
    process.env.NODE_ENV === 'development' &&
    /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin ?? '');

  if (
    !origin ||
    configuredOrigins.includes(origin) ||
    isLocalDevelopmentOrigin
  ) {
    return callback(null, true);
  }

  return callback(new Error('Origin is not allowed by CORS.'));
};

app.use(cors({ origin: isAllowedOrigin }));

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Trip Planner Backend is running');
});

app.use('/api/ai', aiRoutes);
app.use('/api/trips', tripRoutes);

// Keep the error handler after route registration so it can handle route errors.
app.use((err, req, res, next) => {
  console.error('Error:', err);
  const status = err.status || 500;
  res.status(status).json({
    error:
      status >= 500 ? 'Internal server error' : err.message || 'Request failed',
  });
});

await connectDB();
const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

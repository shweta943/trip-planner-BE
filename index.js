import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import aiRoutes from './routes/ai.routes.js';
import tripRoutes from './routes/trips.routes.js';
import { connectDB } from './config/database.js';

dotenv.config();
const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
  })
);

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

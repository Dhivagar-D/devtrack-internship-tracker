import express from 'express';
import cors from 'cors';
import applicationRoutes from './routes/applicationRoutes.js';

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_req, res) => res.json({ success: true, message: 'DevTrack API is healthy' }));
app.use('/api/applications', applicationRoutes);

app.use((req, res) => res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` }));

app.use((err, _req, res, _next) => {
  console.error(err);
  if (err.name === 'ValidationError') {
    return res.status(400).json({ success: false, message: Object.values(err.errors).map(e => e.message).join(', ') });
  }
  if (err.name === 'CastError') return res.status(400).json({ success: false, message: 'Invalid application ID' });
  res.status(err.status || 500).json({ success: false, message: err.message || 'Internal server error' });
});

export default app;

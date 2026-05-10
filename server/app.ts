import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import petsRouter from './routes/pets';
import applicationsRouter from './routes/applications';
import notificationsRouter from './routes/notifications';
import authRouter from './routes/auth';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();

app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/pets', petsRouter);
app.use('/api/applications', applicationsRouter);
app.use('/api/notifications', notificationsRouter);
app.use('/api/auth', authRouter);

// Serve frontend static files in production (standalone mode only)
if (process.env.NODE_ENV === 'production') {
  const distPath = path.resolve(__dirname, '../dist');
  app.use(express.static(distPath));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

export default app;

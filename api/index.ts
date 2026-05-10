import express from 'express';
import cors from 'cors';
import petsRouter from './routes/pets';
import applicationsRouter from './routes/applications';
import notificationsRouter from './routes/notifications';
import authRouter from './routes/auth';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/pets', petsRouter);
app.use('/api/applications', applicationsRouter);
app.use('/api/notifications', notificationsRouter);
app.use('/api/auth', authRouter);

export default app;

import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import resourceRoutes from './routes/resourceRoutes.js';

const app = express();
const configuredClientUrl = process.env.CLIENT_URL;
app.use(cors({
  origin(origin, callback) {
    if (!origin) return callback(null, true);

    const isLocalViteOrigin = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
    const isConfiguredOrigin = configuredClientUrl && origin === configuredClientUrl;
    if (isLocalViteOrigin || isConfiguredOrigin) return callback(null, true);

    return callback(new Error('Origin not allowed by CORS'));
  }
}));
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_req, res) => res.json({ status: 'ok', app: 'VAYUNI API' }));
app.use('/api/auth', authRoutes);
app.use('/api/resources', resourceRoutes);

app.use((req, res) => res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` }));
export default app;

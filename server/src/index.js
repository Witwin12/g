import express from 'express';
import cors from 'cors';
import goldRoutes from './routes/goldRoutes.js';
import { config } from './config/index.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use(goldRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ success: false, error: 'Internal server error' });
});

app.listen(config.PORT, () => {
  console.log(`Gold Price Server running on http://localhost:${config.PORT}`);
});

export default app;

import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';

dotenv.config();

const app = express();

const allowedOrigins =
    process.env.CLIENT_ORIGIN?.split(',')
        .map((s) => s.trim())
        .filter(Boolean) || ['http://localhost:5173', 'http://127.0.0.1:5173'];

app.use(
    cors({
        origin: allowedOrigins,
        credentials: true,
    })
);
app.use(express.json({ limit: '32kb' }));

app.get('/health', (req, res) => {
    res.json({ ok: true });
});

app.use('/api/auth', authRoutes);

app.use(errorHandler);

const PORT = Number(process.env.PORT) || 5000;

async function start() {
    await connectDB();
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

start().catch((err) => {
    console.error('Failed to start server:', err);
    process.exit(1);
});

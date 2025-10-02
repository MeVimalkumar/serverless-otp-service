import express from 'express';
import logger from 'pino-http';
import otpRoutes from './routes/otp';

const app = express();
app.use(logger());
app.use(express.json());
app.use('/api', otpRoutes);

export default app;

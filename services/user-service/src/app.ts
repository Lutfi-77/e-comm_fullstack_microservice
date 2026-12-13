import express, { Request, Response } from 'express';
import sellerRoutes from './presentation/routes/sellerRoute';
import userRoutes from './presentation/routes/userRoute';
import storeRoutes from './presentation/routes/storeRoute';
import addressRoutes from './presentation/routes/addressRoute';
import { errorHandler } from './presentation/middlewares/errorHandler';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';

const app = express();
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:5000',
  'http://localhost:5001',
];

app.use(helmet());
app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());

app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({
    status: 'success',
    service: 'User Service',
    message: 'User Service is healthy and running 🚀',
    timestamp: new Date().toISOString(),
  });
});

app.use('/seller', sellerRoutes);
app.use('/', userRoutes);
app.use('/store', storeRoutes);
app.use('/address', addressRoutes);

app.use(errorHandler);

export default app;

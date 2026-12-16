import express, { Request, Response, Application } from 'express';
import ErrorHandler from './utils/errorHandler';
import apiRoutes from './routes/index.route';

const app: Application = express();

app.use(express.json());

app.get('/api/v1/health', (req: Request, res: Response) => {
  res.status(200).json({
    status: 'success',
    message: 'API product is healthy and running 🚀',
    timestamp: new Date().toISOString(),
  });
});

app.use('/', apiRoutes);

app.use((req: Request, res: Response) => {
  res.status(404).json({
    status: 'error',
    message: `Route ${req.originalUrl} not found on Product Service`,
  });
});

app.use(ErrorHandler);

export default app;

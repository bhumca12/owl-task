import express from 'express';
import transcriptionRoutes from './routes/transcriptionRoutes';
import connectDB from './config/db';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import cors from 'cors';
import requestValidator from './middlewares/requestValidator';
import { handleError } from './utils/errorHandler';

const app = express();

app.use(helmet());
app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
}));
app.use(cors({
  origin: "*",
}));
app.use(express.json());
app.use(requestValidator);

connectDB().then(() => {
  app.use('/api', transcriptionRoutes);

  app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
    handleError(err, res);
  });

  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});

export default app;
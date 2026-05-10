import cors from 'cors';
import express from 'express';
import userRoutes from './routes/users.routes.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/users', userRoutes);

app.use((err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  const statusCode =
    err.name === 'ValidationError' ? 400 :
    err.name === 'CastError' ? 400 :
    err.code === 11000 ? 409 :
    500;

  const message =
    err.code === 11000
      ? 'Email already exists'
      : err.message || 'Internal server error';

  res.status(statusCode).json({ message });
});

export default app;

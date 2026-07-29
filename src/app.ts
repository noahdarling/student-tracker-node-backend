import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import appRoutes from './routes/main.route';

dotenv.config({ path: `${__dirname}/../.env`, override: true });
console.log('printingn process:\n', process.env.DB_CONNECTION_STRING);
const app = express();

app.use(
  cors({
    origin: [
      `http://localhost:5173`,
      `https://stuent-tracker-react-frontend-sepia.vercel.app/`,
    ],
    credentials: true,
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api', appRoutes);

export default app;

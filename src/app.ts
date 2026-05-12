import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import { db } from './dbconnection';
import appRoutes from './routes/main.route';

dotenv.config({ path: `${__dirname}/../.env`, override: true });
console.log('printingn process:\n', process.env.DB_CONNECTION_STRING);
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api', appRoutes);

db.then(() => {
  app.listen(port, () =>
    console.log(`server running at http://localhost:${port}`),
  );
});

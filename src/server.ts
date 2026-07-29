import dotenv from 'dotenv';
import mongoose from 'mongoose';
import app from './app';

dotenv.config({ path: `${__dirname}/../.env`, override: true });
const PORT = process.env.PORT || 3000;

console.log(__dirname);

const dbConnectionString =
  process.env.DB_USERNAME && process.env.DB_PASSWORD
    ? `mongodb+srv://${process.env.DB_USERNAME}:${process.env.DB_PASSWORD}@${process.env.DB_CONNECTION_STRING}/${process.env.DB_NAME}`
    : undefined;
console.log(`db connection string: ${dbConnectionString}`);

if (!dbConnectionString) {
  console.error(
    'Database connection string is not defined. Please check your environment variables.',
  );
  process.exit(1);
}

async function startServer() {
  try {
    await mongoose.connect(dbConnectionString as string);
    console.log(
      `Database connection successfully to ${process.env.DB_APP_NAME}/${process.env.DB_NAME}`,
    );

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Error starting server:', error);
    process.exit(1);
  }
}

startServer();

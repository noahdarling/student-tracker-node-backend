import dotenv from 'dotenv';
import mongoose from 'mongoose';

dotenv.config({ path: `${__dirname}/../.env`, override: true });

console.log(__dirname);

const dbConnectionString = `mongodb+srv://${process.env.DB_USERNAME}:${process.env.DB_PASSWORD}@${process.env.DB_CONNECTION_STRING}/${process.env.DB_NAME}`;
console.log(`db connection string: ${dbConnectionString}`);
//db connection
export const db = mongoose
  .connect(dbConnectionString)
  .then((res) => {
    if (res) {
      console.log(
        `Database connection succeffully to ${process.env.DB_APP_NAME}/${process.env.DB_NAME}`,
      );
    }
  })
  .catch((err) => {
    console.log(`error connecting to ${process.env.DB_NAME}: ${err}`);
  });

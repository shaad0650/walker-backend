import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
import { connectDB } from './config/db.js';

const app = express();

const PORT = process.env.PORT || 5000;
//setting up the middleware
app.use(express.json());

//setting up the database
connectDB();
//setting up the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

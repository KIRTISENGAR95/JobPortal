import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import morgan from 'morgan';
import colors from "colors";

import connectDB from './config/db.js';

import authRoutes from './routes/authRoutes.js';
import testRoutes from './routes/testRoutes.js';
import jobRoutes from './routes/jobRoutes.js';

dotenv.config();
connectDB();

const app = express();

app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

app.use("/api/v1/test", testRoutes);
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/job", jobRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Node Server is running In ${process.env.DEV_MODE} Mode on port no ${PORT}`.bgCyan.white);
});
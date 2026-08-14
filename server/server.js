import dotenv from 'dotenv';
dotenv.config();
import mongoose from 'mongoose';
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import logger from './middleware/logger.js';
import sessionRoutes from './routes/sessionRoutes.js'
const app = express();
connectDB();
app.use(cors());
app.use(express.json());
app.use(logger);
app.use('/api/sessions', sessionRoutes);
app.use((req, res, next) => {
    res.status(404).json({ message: 'Route not found' });
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: err.message || 'Something went wrong!' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

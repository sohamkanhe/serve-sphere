import express from 'express';
import cors from 'cors';
import * as dotenv from 'dotenv';
import connectDB from './config/db';
import authRoutes from './routes/authRoutes';
import ngoRoutes from './routes/ngoRoutes';
import uploadRoutes from './routes/uploadRoutes';
import publicRoutes from './routes/publicRoutes';
import razorpayRoutes from './routes/razorpayRoutes';
import path from 'path';

// Load environment variables
dotenv.config();

// TODO: Move this to a .env file
process.env.JWT_SECRET = 'your_jwt_secret';

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
console.log('Auth routes registered');
app.use('/api/ngo', ngoRoutes);
console.log('Ngo routes registered');
app.use('/api/upload', uploadRoutes);
console.log('Upload routes registered');
app.use('/api/public', publicRoutes);
console.log('Public routes registered');
app.use('/api/razorpay', razorpayRoutes);
console.log('Razorpay routes registered');

// Serve static files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

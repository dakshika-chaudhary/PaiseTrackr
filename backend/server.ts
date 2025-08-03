import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import mongoose from 'mongoose';
import { Pool } from "pg";
import authRouter from './routes/authRouter.ts';
import protectedRoute from './routes/protected.ts';
import transactionRouter from './routes/transactionRouter.ts';
import smsParserRoutes from './routes/smsParserRoutes.ts';
import expenseCategoryRouter from "./routes/expenceCategoryRouter.ts";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
app.use('/api', protectedRoute);
app.use('/api/transactions',transactionRouter)
app.use('/api/sms',smsParserRoutes);
app.use('/api/categories',expenseCategoryRouter);

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI as string)
.then(()=>{
    console.log('Connected to MongoDB');
})
.catch((err)=>{
    console.error('MongoDB connection error:', err);
})

// PostgreSQL connection
const pool = new Pool({
  connectionString: process.env.POSTGRES_URI,
});
pool.connect()
  .then(() => console.log("PostgreSQL connected"))
  .catch(err => console.error("PostgreSQL Error:", err));

  app.use('/api/auth', authRouter);

app.get('/', (req, res) => {
  res.send('Backend is running...');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

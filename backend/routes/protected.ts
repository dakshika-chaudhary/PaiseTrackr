
import express from 'express';
import authMiddleware from '../middleware/auth.ts';

const router = express.Router();

router.get('/dashboard',authMiddleware,(req,res)=>{
    const user = (req as any).user
    res.json({message: 'Welcome to your dashboard', user});
});

export default router;
// This file defines a protected route that requires authentication to access the dashboard.
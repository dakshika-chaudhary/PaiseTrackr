 import express from 'express';
import Transaction from '../models/transactionModel.ts';

import authMiddleware from '../middleware/auth.ts';

const router = express.Router();

router.post('/add',authMiddleware,async(req,res)=>{
    try{
        const {type,amount,category,date,note} = req.body;
        const transaction = new Transaction({
            userId:(req as any).user?.id,
            type,
            amount,
            category,
            date,
            note,
        });
        await transaction.save();
        res.status(201).json(transaction);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to add transaction' });
  }


});

router.get('/all',authMiddleware,async(req,res)=>{
    try{
        const transaction = await Transaction.find({userId:(req as any).user.id});
        res.status(200).json(transaction);
    }
     catch (err) {
      console.log(err);
    res.status(500).json({ message: 'Failed to fetch transactions' });
  }
});

export default router;
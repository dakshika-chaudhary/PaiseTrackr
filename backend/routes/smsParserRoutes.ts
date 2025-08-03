import express from 'express';
import authMiddleware from '../middleware/auth.ts';
import Transaction from '../models/transactionModel.ts';
import {parseSMS} from '../utils/smsParser.ts';


const router = express.Router();

router.post('/parse-sms',authMiddleware,async(req,res)=>{
    const {sms} = req.body;

    if(!sms){
        return res.status(400).json({message:"SMS content is required"});
    }

    const parsed = parseSMS(sms);
    if(!parsed){
    return res.status(422).json({ message: "Could not parse SMS" });
    }
    try{
        const transaction = new Transaction({
             userId: (req as any).user.id,
             ...parsed,
        });
         await transaction.save();
          res.status(201).json({ message: "Transaction added from SMS", transaction });
    }
    catch (error) {
    console.error("SMS transaction save error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default router;

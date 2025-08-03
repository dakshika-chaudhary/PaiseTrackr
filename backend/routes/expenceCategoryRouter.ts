import express from 'express';
import ExpenseCategory from '../models/ExpenseCategory.ts';
import authMiddleware from '../middleware/auth.ts';

const router = express.Router();

router.post("/add",authMiddleware,async(req,res)=>{
    
    try{
        const {name} = req.body;
        const userId = (req as any).user.id;

        const category = new ExpenseCategory({name,userId});
        await category.save();
        res.status(201).json({message:"Catgory created",category});
    }
    catch(error){
        res.status(500).json({message:"Falied to create category"});
    }
});

router.get("/",authMiddleware,async(req,res)=>{
    try{
        const userId = (req as any).user.id;

        const categories = await ExpenseCategory.find({userId});
        res.status(200).json(categories);
    }
    catch(error){
        console.log(error);
        res.status(500).json({message:"Failed to fetch categories"});
    }
});

export default router;
import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.ts';

const router = express.Router();

router.post('/register',async(req,res)=>{
    const {name,email,password}=req.body;

    try{
        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(400).json({message: 'User already exists'});
        }

        const hashedPassword = await bcrypt.hash(password,10);
        const user = new User({
            name,
            email,
            password: hashedPassword
        });

        await user.save();

         res.status(201).json({message: 'User registered successfully'});
    }
    catch(error){
        console.error('Registration error:', error);
        res.status(500).json({message: 'Internal server error'});
    }

});

router.post('/login',async(req,res)=>{
    const {email,password} = req.body;
    try{
        const user=await User.findOne({email});
        if(!user){
            return res.status(400).json({message: 'User not found'});
        }

        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(400).json({message:"Invalid credential password"});   
        }

        const token=jwt.sign({userId:user._id},process.env.JWT_SECRET!,{
            expiresIn:'24h',
        })

        res.json({token,user:{name:user.name,email:user.email}});
    }
    catch(error){
        console.error('Login error:', error);
        res.status(500).json({message: 'Internal server error'});
    }
})

export default router;
const bcrypt=require('bcryptjs');
const jwt=require('jsonwebtoken');
const User=require('../models/User');

// Register a new user
exports.register=async(req,res)=>{
    try {
        const {name,email,password,role}=req.body;
        const already=await User.findOne({email})
        if(already){
            return res.status(400).json({message:'User already exists'})
        }

        if(!name || !email || !password || !role){
            return res.status(400).json({message:'Please provide all required fields'})
        }
        if(password.length<6){
            return res.status(400).json({message:'Password must be at least 6 characters'})
        }
        // if(!['admin','employer','jobseeker'].includes(role)){
        //     return res.status(400).json({message:'Invalid role'})
        // }
        const bcryptedPassword=await bcrypt.genSalt(10)
        const hashedPassword=await bcrypt.hash(password,bcryptedPassword);
        const user=await User.create({
            name,
            email,
            password:hashedPassword,
            role
        })
        res.json({message:'User registered successfully',user})
    } catch (error) {
        res.status(500).json({message:'Failed to registering user',error:error.message})
    }
}


// Login user
exports.login=async(req,res)=>{
    try {
        const {email,password}=req.body;
         if(!email || !password){
            return res.status(400).json({message:'Please provide all required fields'})
        }
        const user=await User.findOne({email})
        if(!user){
           return res.status(400).json({message:'Invalid credentials'})
        }
        const isMatch=await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(400).josn({
                message:'Invalid credentials'
            })  
        }
        const token=jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:'1d'})
        res.cookie('token',token).json({message:'Login successfully',token})
    } catch (error) {
        res.status(500).json({message:'Failed to login user',error:error.message})
    }
}
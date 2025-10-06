const User  = require('../models/userModel'); 

exports.signupUser = async(req,res)=>{
    try{
        const {name,email,role,password,status} = req.body;

        const  user  = new User({
            name,
            email,
            role:role || 'user',
            password,
            status:status || 'active'
        })
        
        await user.save()

        res.status(201).json({success:true,data:user})
    }catch(err){
        res.status(500).json({success:false,message:err.message})
    }

}

exports.loginUser = async(req,res)=>{
    try{
        const { email, password } = req.body;

        const user = await User.findOne({email}).select('+password')

        if(!user){
            res.status(404).json({success:false,message:"User not found"})
        }

        const isMatch = await user.matchPassword(password)

        if(!isMatch){
            res.status(401).json({success:false,message:"Invalid credentials"})
        }

        res.status(200).json({success:true,data:user,message:"login successfull"})
    }catch(err){
        res.status(500).json({success:false,message:err.message})
    }

}
    
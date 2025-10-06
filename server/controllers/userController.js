const User = require('../models/userModel');

exports.getAllUsers = async(req,res)=>{
    try{
        const users = await User.find({isDeleted:false})
        if(!users){
            return res.status(404).json({success:false,message:"Users Not Found"})
        }
        return res.status(200).json({success:true,data:users})
    }catch(err){
        return res.status(500).json({success:false,message:err.message})
    }
}

exports.getUserById = async(req,res)=>{
    try{
        const{id} = req.params
        const user = await User.findById({_id:id, isDeleted:false});
        if(!user){
            return res.status(404).json({success:false,message:"User not found"})
        }
        return res.status(200).json({success:true,data:user})
    }catch(err){
        return res.status(500).json({success:false,message:err.message})
    }
}

exports.updateUserById = async(req,res)=>{
    try{
        const{id} = req.params
        const {name,email,role,password,status} = req.body;
        const updateUser = await User.findByIdAndUpdate(
            id,
            {name,email,role,password,status},
        {new:true,runValidators:true});
        if(!updateUser){
            return res.status(404).json({success:false,message:"User not found"})
        }
        return res.status(200).json({success:true,data:updateUser})
    }catch(err){
        return res.status(500).json({success:false,message:err.message})
    }
}

exports.softDeleteUserById = async(req,res)=>{
    try{
        const{id} = req.params
        const deleteUser = await User.findByIdAndUpdate(
            id,
            {isDeleted:true,deletedAt:new Date()},
            {new:true});
        if(!deleteUser){
            return res.status(404).json({success:false,message:"User not found"})
        }
        return res.status(200).json({success:true,data:deleteUser})
    }catch(err){
        return res.status(500).json({success:false,message:err.message})
    }
}
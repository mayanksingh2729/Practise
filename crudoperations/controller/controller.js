// const mongoose=require('mongoose')
const User=require('../model/model')


exports.create=async(req,res)=>{
        const {name,email,message}=req.body
        const user=new User({name,email,message})
        await user.save()
        res.status(201).json({
            status:true,
            user
        })
}

exports.getAll=async(req,res)=>{
    const users=await User.find()
    res.status(200).json({
        status:true,
        users
    })
}


exports.edit=async(req,res)=>{
    const {name,email,message}=req.body
    const user=await User.findByIdAndUpdate(req.params.id,{name,email,message})

    res.status(200).json({
        status:true,
        user
    })
}

exports.del=async(req,res)=>{
    const user=await User.findByIdAndDelete(req.params.id)
    
    res.status(200).json({
        status:true,
        user
    })
}
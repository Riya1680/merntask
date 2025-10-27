import express from "express"
import bcrypt from "bcrypt"
import { User } from "../model/userModel.js"
import jwt from "jsonwebtoken"


const generateToken = (userId) => {
    return jwt.sign({id:userId }, "secret", {
        expiresIn: "7d",
    })
}
export const register = async(req, res) => {
    const {name, email, phone, password} = req.body;
    if(!email){
        res.json("email is required")
    }
    let user = await User.findOne({email})
    console.log(user)
    if(user){
        res.status(400).json("email is already registered")
    }

     const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = User.create({
        name, email, phone, password: hashedPassword
    })
    res.status(200).json({
        message : "user is registered",
         newUser 
    })
}

export const login = async(req, res) => {
    try {
        const {email, password} = req.body;
        let user = await User.findOne({email})
        if(!user){
            res.status(400).json({message: "firstly user registered then login!!"})
        }
       const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(400).json({ message: "Invalid password!" });
        }

        const token = generateToken(user._id);

        res.status(200).json({ message: "User logged in successfully!" , token});
    } catch (error) {
        res.status(400).json({ message : error.message})
    }
}
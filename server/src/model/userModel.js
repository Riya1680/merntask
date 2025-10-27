import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
    name :{
        type: String,
    },
    email:{
      type: String,
      required: true,
      unique: true,
    },
    phone:{
        type:Number,
        required: true,
    },
    password:{
        type: String,
        required: true
    }
})

export const User = mongoose.model("Task", userSchema)
import mongoose from "mongoose";

const roleSchema=new mongoose.Schema({
    name:{
        type:String,
        unique:true,
        required:true,
    },

    permissions:[
      {
        type:mongoose.Types.ObjectId,
        ref:"permission"
      }
    ]
})

export const roleModel=mongoose.model("Roles",roleSchema);
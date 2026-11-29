import mongoose from "mongoose";

const PermissionSchema=new mongoose.Schema({
    name:{
        type:String,
        unique:true,
    },
    description:{
        type:String,
        default:" ",
    }
})

export const PermissionModel=mongoose.model("permission",PermissionSchema);
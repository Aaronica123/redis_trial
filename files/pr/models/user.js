import mongoose from "mongoose"
const roles={
    user_role:"user_role",
    regsitry:"regsitry"
}

const User=mongoose.Schema({
    user_email:{
        type:String,
        required:true,
        maxlength:255
    },
    user_role:{
        type:String,
        enum: roles,
        default: "User_role",
        required:true
    },
    user_id:{
        type:Number,
        required:true,
        maxlength:10
    }
})

const user_model=mongoose.model("user_table",User);

export default user_model;


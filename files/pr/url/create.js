import  mongoose from "mongoose";
import user_model from "../models/user.js";

async function create(req,res){
    try{
        const {user_id,user_email,user_role}=req.body;
        if(!user_id||!user_email||!user_role){
            console.log("Enter all values");
            return res.status(400).json({"message":"Enter all values"});
        }
        const resp=await user_model.create({
            user_id:user_id,
            user_email:user_email,
            user_role:user_role
        })
        if(resp){
            console.log("success");
            return res.status(201).json({"message":"created user"});
        }else{
            console.log("failed");
            return res.status(500).json({"message":"Server error"})
        }
    }
    catch(error){
        console.log(error.message);
    }
} 

export default create;
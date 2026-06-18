import mongoose from "mongoose";
import dotenv from "dotenv";
import { createClient } from 'redis';
import redis_1 from "./redis.js";
async function connect(){
    try{

redis_1();
    
    dotenv.config();
    const pass=process.env.password
    // console.log(pass);
    const enc=encodeURIComponent(pass);
    const path=`mongodb+srv://java_refresh:${enc}@cluster0.t0mdssq.mongodb.net/?appName=Cluster0`

    const resp=await mongoose.connect(path);
    if(resp){
        console.log("connection established")
    }
    else{
        console.log("connection failed");
    }
    }
    catch(error){
        console.log(error.message);
    }
}

export default connect;
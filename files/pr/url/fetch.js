import user_model from "../models/user.js";
import redis_1 from "../redis.js";

async function fetch(req,res){
    try{
        const data=redis_1();
        const d=await data.get(value);
        if(d){
            console.log("found")
        }
        else{
            console.log("not found");
        }
        const resp=await user_model.find({});
       
        
        if(resp){
            console.log("fetched")
            return res.status(200).json({"message":"data fetched",
                resp
            })
        }
        else{
            console.log("failed");
            return res.status(500).json({"message":"failed to fetch"});
        }
    }
    catch(error){
        console.log(error.message);
        
    }
}
export default fetch;
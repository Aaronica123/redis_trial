import redis from "redis";
import user_model from "./models/user.js";
const red=redis;
function redis_1(){
try{ 
const cl=red.createClient({
    host:"redis-server",
    port:6379
})
const res=async()=>{
    
    await cl.connect();
    console.log("redis has been connected");
    cl.set

}
res();
const d=async()=>{
    const g=await cl.get("value");
    if(g){
        console.log("cache found");
    }
    else{
        console.log("no cache available");
        const f=await user_model.find({});
        const st=await cl.set("value",JSON.stringify(f));
        if(st){
            console.log("cache saved")
        }
        else{
            console.log("an error occured")
        }
    }
}
d();
return cl;
}
    catch(error){
        console.log(error.message);
    }

}
export default redis_1;
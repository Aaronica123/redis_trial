import app from "./app.js";
import connect from "./connect.js";

function start(){
    try{
    connect();

    app.listen(3001);
    console.log("app is listening");
    }
    catch(error){
        console.log(error.message)
    }
}
start();
const express = require("express");
const app = express();
const cors = require("cors");
let uname = "pravi";
let pass = 123;
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cors())
app.post("/login",function(req,res){
    if(req.body.uname === uname && Number(req.body.pass) === pass){
        res.send(true)
    }
    else{
        res.send(false)
    }
})
app.listen(3000, function(){
    console.log("server started")
})
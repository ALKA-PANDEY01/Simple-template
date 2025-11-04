const express=require ("express");
const app=express();
let port=3000;
const path=require("path");
app.listen (port,()=>{
    console.log(`app listening on port ${port} `);
});


app.use(express.static(path.join(__dirname,"public/html")));
app.use(express.static(path.join(__dirname,"public/css")));
app.get("/",(req,res)=>{
    res.sendFile("index.html");
})
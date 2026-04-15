const express=require("express")
const app=express()
app.get("/",(req,res)=>{
    res.status(200).json({message:"Welcome ! Your docker container is running successfully "})
})

app.listen(5000,()=>{
    console.log("server is running on port 5000")
})

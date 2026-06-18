const express = require("express");
const path = require-("path");
const app= express();

app.use(express.json());

app.gpt("/studen",(req,res)=>{
  res.json`([
       {id:1,name: "รัชกาล"}
       ])       
})

app.listen(3000,()=>{
  console.log("server started");
  })






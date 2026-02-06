import express from 'express'
import mongoose from 'mongoose';
import { shortUrl, getOriginalUrl } from "./Controllers/url.js";

const app=express()
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
mongoose.connect(
    "mongodb+srv://URL_Shorten:database123@cluster0.7h0yraz.mongodb.net/?appName=Cluster0",
  ).then(() => console.log("mongoDB connected"));

//   rendering ejs file
app.get('/',(req,res)=>{
    res.render('index',{shortUrl:null})
})

// shorting url logic
app.post('/short',shortUrl)

// redirect to original url using short code :- dynamic routing
app.get("/:shortCode", getOriginalUrl);

const port = 1000;
app.listen(port,()=>console.log(`server is running on port ${port}`));

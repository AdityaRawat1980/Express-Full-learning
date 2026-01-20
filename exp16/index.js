import { MongoClient } from "mongodb";
import express from "express";
import dotenv from "dotenv";
dotenv.config();

const url ="mongodb+srv://adityarawat1980:XZJbqDSPqsAuDjpO@cluster0.wcgvsct.mongodb.net/?appName=Cluster0";
const dbName = "school";
const collectionName = "student";
const Client = new MongoClient(url);
// Client.connect().then(()=>{
//     console.log("Mongodb connected");
// })

async function dbConnection(){
    try{
        await Client.connect();
        console.log("Database connected");
        const db = Client.db(dbName);
        const collectResult = db.collection(collectionName);
        const reslt = await collectResult.find({}).toArray();
        console.log(reslt);
    } catch(err){
        console.log(err);
    }
}

dbConnection();
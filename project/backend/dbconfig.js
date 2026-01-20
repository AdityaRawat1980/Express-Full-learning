import { MongoClient } from 'mongodb';
import dotenv from 'dotenv'
dotenv.config();

const url = process.env.URL_MONGO ;
const dbName =process.env.DB_NAME ;
export const collectionName =process.env.COLLECTION_NAME ;
const Client = new MongoClient(url);

export const connestion = async ()=>{
    const connect = await Client.connect();
    connect.db(dbName);
}

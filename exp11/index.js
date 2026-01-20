import express from 'express';
import { MongoClient} from 'mongodb';
const app = express();
const dbName = 'Employes';
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);
const path = './view';
app.set('view engine','ejs');


app.get('/',async(req,res)=>{
    await client.connect();
    const db =client.db(dbName);
    const collection = db.collection('inventory')
    const result = await collection.find().toArray();
    // console.log(result);
    console.log('Request received');
    res.render('ht',{result});
})

app.listen(4800,()=>{
    console.log('Server is running on port 3000');
});

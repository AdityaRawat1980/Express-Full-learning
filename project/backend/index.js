import express from 'express';
import {connestion} from 'dbconfig.js'
import { collectionName } from './dbconfig';
const app = express();

app.use(espress.URL)

app.post('/add-task',async(req,res)=>{
  const db = await connestion();
  const collection = await db.collection(collectionName);
  const result = await collection.InsertOne(req.body)
});

app.get('/', (req, res) => {
  res.send({
    message: 'basic express server',
    success: true
  });
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
import express from 'express';
import { handelUser } from './controller/usercontroller.js';
const app = express();

app.set('view engine','ejs');

app.get('/user',handelUser);

app.listen(3000,()=>{
    console.log("Server started at port 3000");
});
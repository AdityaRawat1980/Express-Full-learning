// const express = require('express');
// const app = express();
// app.get('/', (req, res) => {
//     res.send('<h1>Hello, World!</h1>');
// });

// app.get('/about', (req, res) => {
//     res.send('<h1>This is about page</h1>');
// });

// app.get('/contact', (req, res) => {
//     res.send('<h1>This is contact page</h1>');
// });

// app.listen(4800);
// const express = require('express');
// const app = express();
// console.log(app);
 import express from 'express';
 import home from './home.js';
 import about,{contact} from './about.js';
const app = express();
app.get('/',(req,res)=>{
    // res.send('<h1>Hello, World!</h1>');
    res.send(home());
})
app.get('/about',(req,res)=>{
    // res.send('<h1>This is about page</h1>');
    res.send(about());
});
app.get('/contact',(req,res)=>{
    // res.send('<h1>This is about page</h1>');
    res.send(contact());
});

app.listen(4800);
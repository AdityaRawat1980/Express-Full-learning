// import express from 'express';
// const app = express();

// function checkRouts(req,res,next){
//     console.log(`Request URL: ${req.url}, Method: ${req.method}`);
//     next();
// }
// app.use(checkRouts);

// app.get('/', (req, res) => {
//   res.send('Hello, World!');
// });

// app.get('/products', (req, res) => {
//     res.send('Products List');
// });

// app.get('/user', (req, res) => {
//     res.send('Users List');
// });

// app.listen(3000, () => {
//   console.log('Server is running on http://localhost:3000');
// });




// import express from 'express';
// const app = express();

// function ageCdhecker(req,res,next){
//     if(!req.query.age || req.query.age<18){
//         res.send("this is an adult websit you can not acess")
//     }
//     else{
//         next();
//     }
// }

// 
import express from 'express';
const app = express();

function checkRouts(req,res,next){
    console.log(`Request URL: ${req.url}, Method: ${req.method}`);
    next();
}

function ageCdhecker(req,res,next){ 
    if(!req.query.age || req.query.age<18){
        res.send("this is an adult websit you can not acess")
    }   
    else{
        next();
    }
}

app.use(checkRouts);
app.use(ageCdhecker);

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.get('/products',ageCdhecker,checkRouts, (req, res) => {
    res.send('Products List');
});

app.get('/user', (req, res) => {
    res.send('Users List');
});

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});


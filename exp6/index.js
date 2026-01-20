import express from  'express';
const app= express();

app.set('view engine','ejs');
app.use(express.urlencoded({extended:false}));

app.get('/add-user',(req,res)=>{
    res.render('add-user');
})

app.post('/submit-user',(req,res)=>{
    const reqBody = req.body;
    res.render('submit-user',reqBody)
})

app.get('/',(req,res)=>{
    res.send('hello world');
});

app.get('/User',(req,res)=>{
    const user=["Aditya","Azeem","Ravi","Suresh","Mahesh"];
    const isLogin = false;
    res.render('user',{users:user,isLogin:isLogin});
});

app.listen(3000,()=>{
    console.log('Server is running ');
});
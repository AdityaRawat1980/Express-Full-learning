import express from 'express';
const app = express();

app.get('/',(req,res)=>{
    const users =["Aditya", "Budi", "Citra"];
    let data = `<ul>`;
    for(let i=0;i<users.length;i++){
        console.log(users[i]);
        data += `<li><a href='/user/${users[i]}'>${users[i]}</a></li>`;
    }
    data += `</ul>`;
    res.send(data);
});

app.get('/user/:name',(req,res)=>{
    console.log(req.params.name);
    const username = req.params.name;
    res.send(`<h1>Welcome, ${username}!</h1>`);
});

app.listen(3000,()=>{
    console.log('Server is running on port 3000');
})
import express from 'express';
const app = express();
import userData from './users.json' with { type: 'json' };

app.get('/', (req, res) => {
    console.log(userData);
  res.send(userData);
});

app.get('/user/:id',(req, res) => {
    const userId = req.params.id;
    let filterData = userData.filter((user)=> user.id == userId);
    // console.log(userId);
    // res.send(`User ID requested: ${userId}`);
    res.send(filterData);
});

app.get('/username/:name',(req,res)=>{
  const name =req.params.name;
  console.log(name);
  let filterData = userData.filter((user)=>user.name.toLowerCase() == name.toLowerCase());
  res.send(filterData);
})


app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
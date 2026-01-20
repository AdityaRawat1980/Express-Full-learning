import express from 'express';
import morgan from 'morgan';
const app = express();

app.use(morgan('dev'));

app.get('/', (req, res) => {
  res.send('Hello, World!');
});
app.get('/user', (req, res) => {
    res.send('Users List');
});
app.get('/wait',(req,res)=>{
    setTimeout(()=>{
        res.send('Thanks for waiting three seconds!');
    },3000);    
});
app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});
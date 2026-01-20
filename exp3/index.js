import express from 'express';
const app = express();
import path from 'path';

const pubpath = path.resolve('public');

app.use(express.static(pubpath));
console.log(`Static files are being served from: ${pubpath}`);

app.get('/', (req, res) => {
  res.sendFile(path.resolve('view/index.html'));
});

app.get('/login',(req, res)=>{
    res.sendFile(path.resolve('view/login.html'));
});

app.get('/submit',(req, res)=>{
    res.sendFile(path.resolve('view/submit.html'));
})

app.use((req, res)=>{
    res.status(404).sendFile(path.resolve('view/404.html'));
});

app.listen(3000, () => {
  console.log('exp3 is running on port 3000');
});
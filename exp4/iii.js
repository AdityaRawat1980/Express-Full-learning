import express from 'express';
const app = express();


app.get('/', (req, res) => {
  res.send('Hello, World!');
});
app.get('/error', (req, res,next) => {
    const error = new Error('');
    error.status = 404;
    next(error);
});
app.get('/user', (req, res) => {        
    res.send('Users List');
});
function errorLogger(error,req,res,next){
    res.status(error.status || 500).send("Try after some time");
}
app.use(errorLogger);
app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});

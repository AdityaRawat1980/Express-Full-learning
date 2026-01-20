import express from 'express';
const app = express();
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');

app.get('/add-user', (req, res) => {
    res.render('add-user');
});

app.post('/submit-user', (req, res) => {
    res.render('submit-user',req.body);
    console.log(req.body);
});

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});

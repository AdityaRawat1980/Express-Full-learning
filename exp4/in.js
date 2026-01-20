import exppress from 'express';
import path from 'path';
const app = exppress();

app.use(exppress.urlencoded({ extended: true }));
app.use(exppress.static('public'));

app.get('/', (req, res) => {
    const filepath = path.resolve('./view/home.html');
    res.sendFile(filepath);
});

app.get('/login', (req, res) => {
    res.send(`
        <form action="/submit" method="post">   
            <input type="text" name="username" placeholder="Username" />
            <input type="password" name="password" placeholder="Password" />
            <button type="submit">Login</button>
        </form>
    `);
}); 
app.post('/submit', (req, res) => {
    res.send(`<h1>Form Submitted</h1>`);
    console.log(req.body);
});
app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});
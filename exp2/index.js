// import express from 'express';
// const app = express();

// app.get('/', (req, res) => {
//     res.send('<h1>Hello, on Home Page</h1>');
// });

// app.get('/about', (req, res) => {
//     res.send('<h1>Hello, on About Page</h1>');
// });

// app.get('/login', (req, res) => {
//     res.send(`
//         <form action="/submit" method="post">
//             <input type="text" name="username" placeholder="Username" /><br>
//             <input type="password" name="password" placeholder="Password" /><br>
//             <button type="submit">Login</button>
//         </form>
//     `);
// });

// app.post('/submit', (req, res) => {
//     res.send('<h1>Hello, on Submit Page</h1>');
// });
// app.listen(3000);


import express from 'express';
import login from './login.js';
import home from './home.js';
import submit from './submit.js';
const app = express();

app.get('/', (req, res) => {
    res.send(home());
});

app.get('/about', (req, res) => {
    res.send('<h1>Hello, on About Page</h1>');
});

app.get('/login', (req, res) => {
    res.send(login());
});

app.post('/submit', (req, res) => {
    res.send(submit());
});
app.listen(3000)
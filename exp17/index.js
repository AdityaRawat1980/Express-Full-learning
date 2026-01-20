import express from 'express';
import session from 'express-session';


const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.use(session({
    secret: 'mysecretkey',
}));


app.get('/login', (req, res) => {
    res.render("login");
});

app.post('/profile', (req, res) => {
    res.setHeader('set-cookie','login=true;');
    res.setHeader('set-cookie','username='+req.body.username+';');
    const { username, password } = req.body;
    res.render("profile");
});

app.get('/', (req, res) => {
    let cookiesData = req.get('cookie');
    console.log(cookiesData);
    cookiesData = cookiesData.split(';');
    console.log(cookiesData);
    let data = cookiesData[1];
    let name = data.split('=')[1];
    console.log(name);
    res.render('home', { name  });
});

app.post('/about', (req, res) => {
    req.session.data = req.body;
    console.log(req.session.data);
    res.render("about");
});

app.get('/house', (req, res) => {
    const data = req.session.data;
    console.log(data); 
    res.render("house", { data  });
});

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});
import express from "express";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();
const app = express();

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'adityarawat.rawat2005@gmail.com',
        pass: process.env.webmail
    }
})
app.use(express.urlencoded({extended: true}))
app.use(express.json());
app.set('view engine', 'ejs');

app.get('/mail', (req, res) => {
    res.render('mail');
});

app.post('/email', (req, res) => {
    const {subject, message } = req.body;
    const mailOptions = {
        from: 'adityarawat.rawat2005@gmail.com',
        to :'aar348748@gmail.com',
        subject: subject,
        text: message
    }
    transporter.sendMail(mailOptions,(err,info)=>{
        if(err){
            res.send('Error occurred: ' + err.message);
        }
        else{
            res.send('Email sent: ' + info.response);
        }
    })
    // console.log(`Subject: ${subject}`);
    // console.log(`Message: ${message}`); 
    res.send('Email sent successfully!');
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
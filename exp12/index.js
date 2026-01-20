import express from 'express';
import { MongoClient } from 'mongodb';
import { ObjectId } from 'mongodb';

const app = express();
const dbName = 'schooll';
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

app.set('view engine','ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
client.connect().then((connection) => {
    const db = connection.db(dbName);

    app.get('/api', async (req, res) => {
        const collection = db.collection('student');
        const student = await collection.find().toArray();
        res.send(student);
    });

    app.get('/ui',async(req,res)=>{
        const collection = db.collection('student');
        const student = await collection.find().toArray();
        res.render('ui',{student});
    })
    app.get('/add',async(req,res)=>{
        res.render('form')
    });
    app.post('/add-student', async (req, res) => {
        const collection = db.collection('student');
        const re = await collection.insertOne(req.body);
        console.log(re);
        res.send('data is added sucessfuly');
    });

    app.post('/add-api',async(req,res)=>{
        const {name,age,email}=req.body;
        if(!name || !age || !email){
            return res.status(400).send('All fields are required');
        }s
        const collection =db.collection('student');
        const re = await collection.insertMany(req.body);
        console.log(req.body)
        res.send('hi');
    })

    app.delete('/delete-student/:id', async (req, res) => {
        res.send('Delete student endpoint');
        console.log(req.params.id)
        const collection = db.collection('student');
        const re = await collection.deleteOne({ _id: new ObjectId(req.params.id) });
        if(re){
            console.log('Deleted successfully');
            res.send('Deleted successfully');

        }else{
            console.log('Deletion failed');
            res.send('Deletion failed');
        }
    });
     app.get('/ui/delete-student/:id', async (req, res) => {
        res.send('Delete student endpoint');
        console.log(req.params.id)
        const collection = db.collection('student');
        const re = await collection.deleteOne({ _id: new ObjectId(req.params.id) });
        if(re){
            res.send('Deleted successfully');

        }else{
            res.send('Deletion failed');
        }
    });


    app.get('/ui/student/:id',async(req,res)=>{
        const id = req.params.id;
        // console.log(id);
        // res.send('hi');
        const collection = db.collection('student');
        const re = await collection.findOne({ _id: new ObjectId(req.params.id) });
        res.render('student-up',{re});
    });

    app.get('/student-a/:id',async(req,res)=>{
        const id = req.params.id;
        // console.log(id);
        // res.send('hi');
        const collection = db.collection('student');
        const re = await collection.findOne({ _id: new ObjectId(req.params.id) });
        res.send({
            message: 'Student fetched successfully',
            sucess: true,
            result: re
        });
    });

}).catch((err) => {
    console.log('MongoDB connection error:', err);
});

app.listen(4800, () => {
    console.log('Server is running on port 4800');
});

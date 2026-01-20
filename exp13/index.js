// import mongoose from "mongoose";
// import express from "express";

// async function dbConnection(){
//     try {
//         await mongoose.connect("mongodb://localhost:27017/schooll");
//         const schema = new mongoose.Schema({
//             name: String,
//             age: Number,
//             email: String
//         }, 
//         { collection: 'student' }
//         );

//         const StudentsModel = mongoose.model("student", schema);
//         const result =await StudentsModel.find();
//         console.log(result);
//     } catch (error) {
//         console.error("Error connecting to MongoDB:", error);
//     }
// }
// dbConnection();



import express from "express";
import mongoose from "mongoose";
import student_Model from "./schema/studentModel.js";

const app = express();
app.use(express.json());

await mongoose.connect("mongodb://localhost:27017/schooll").then(() => {
    console.log("DB connected");
}).catch((err) => {
    console.log("Error in DB connection", err);
});



app.get("/", async (req, res) => {
    const studentData = await student_Model.find();
    res.send(studentData);
});

app.post("/add-stu",async (req, res) => {
    const studentData =await student_Model.create(req.body);
    res.send({
        message: "Student added successfully",
        data: studentData
    })
});

app.put("/update-stu/:id", async (req, res) => {
    const id = req.params.id;
    const studentData = await student_Model.findByIdAndUpdate(id,{...req.body})
    res.send({
        message: "Student data updated",
        data: studentData
    });
});

app.delete("/delete-stu/:id", async (req, res) => {
    const id = req.params.id;
    const studentData = await student_Model.findByIdAndDelete(id);
    res.send({
        message: "Student data deleted",
        data: studentData
    });
});

app.listen(4800, () => {
    console.log("Server is running on port 4800");
    
});
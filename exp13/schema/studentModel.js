import mongoose from "mongoose";
import studentSchema from "./user_Schema.js";
const student_MOdel = mongoose.model("student",studentSchema);
export default student_MOdel;
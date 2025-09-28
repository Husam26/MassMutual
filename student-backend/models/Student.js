import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  rollno: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  email: { type: String },
  password: { type: String, required: true },
  backlogs: { type: Number, default: 0 },
  branch: String,
  year: Number,
  semester: Number,
  cgpa: Number,
  no_of_internships: Number,
  sector_of_interest: [String],
});

export default mongoose.model("Student", studentSchema);

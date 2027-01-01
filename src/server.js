//initial starting point of the backend
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
dotenv.config();
//routes........
import admin from "./routes/admin.js";

//Functions from other files............
//read repo function import
import 
{
  getClassCode,
  getSubjectList,
  checkAttendanceRecord
} 
from "./repositories/readDBRepo.js";

//write repo function import
import
{
  addAttendances
}
from './repositories/writeDBRepo.js';


const app = express();
const PORT = process.env.PORT || 5000;

//Middleware
app.use(express.json());
app.use(cors());
app.use("/api/admin",admin);

// Health check route
app.get('/', (req, res) => {
  res.json({ message: 'Student Tracker API is running' });
});

// Sample route
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});
//Other Route should come here..................................................................

//Fetching Students list from DB based on "Department,Section, and Year"
app.get("/api/fetch/classcode/:dept/:sec/:year",async(req,res)=>{
  const {dept,sec,year} = req.params;
  const classCode = await getClassCode(dept,sec,year);
  if(classCode.rowCount <= 0)return res.status(400).json({error:"class not exist"});
  return res.status(200).json({classCode:classCode.rows,message:"class code was fetched succussfully"});
});

//Fetching all subject list from DB
app.get("/api/subjects",async(req,res)=>{
  const subjectList = await getSubjectList();
  return res.status(200).json(subjectList);
})

//Mark attendance
app.post("/api/mark/attendance", async (req, res) => {
  const { studentsData, subjectCode, classCode } = req.body || {};

  if (
    !Array.isArray(studentsData) ||
    studentsData.length === 0 ||
    !classCode ||
    !subjectCode ||
    studentsData.some(
      (student) =>
        !student ||
        student.reg == null ||
        typeof student.status !== "string" ||
        !student.status.trim()
    )
  ) {
    return res.status(400).json({ error: "Invalid attendance data" });
  }

  await addAttendances(classCode, subjectCode, studentsData);

  return res.status(201).json({
    message: "Attendance marked successfully",
  });
});

//Is Attendance Already marked?
app.get("/api/fetch/students/:subjectCode/:classCode",async(req,res)=>{
  const {subjectCode,classCode} = req.params;
  const attendanceRecord = await checkAttendanceRecord(subjectCode,classCode);
  if(!attendanceRecord.isMarked){
    return res.status(200).json({isMarked:false,message:"Attendance is not marked yet",studentsData:attendanceRecord.studentsRecord.rows});
  }
  return res.status(200).json({isMarked:true,message:"Attendance already marked",studentsData:attendanceRecord.studentsRecord.rows});
})

// Catch-all 404
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
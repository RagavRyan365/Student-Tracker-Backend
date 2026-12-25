import express from "express"
import {
    addStudents,
    addFaculties,
    addSubjects
} from "../repositories/writeDBRepo.js"

const admin = express.Router();

admin.post("/add/students",async(req,res)=>{
  const {students} = req.body || {};
  if(!Array.isArray(students) || students.length == 0 || 
    students.some((student)=>{
      !student || student.registerno == null || !student.email.includes("@")
    }
  )){
    return res.status(400).json({message:"Wrong fomate Add failed"});
  }
  await addStudents(students);
  return res.status(201).json({message:"Students data successfully added to the DB"});
})

admin.post("/add/faculties",async(req,res)=>{
  const {faculties} = req.body || {};
  if(!Array.isArray(faculties) || faculties.length == 0 || 
    faculties.some((faculty)=>{
      !faculty || faculty.facultyCode == null || !faculty.email.includes("@")
    }
  )){
    return res.status(400).json({message:"Wrong fomate Add failed"});
  }
  await addFaculties(faculties);
  return res.status(201).json({message:"Students data successfully added to the DB"});
})

admin.post("/add/subjects",async(req,res)=>{
  const {subjects} = req.body || {};
  if(!Array.isArray(subjects) || subjects.length == 0 || 
    subjects.some((subject)=>{
      !subject || subject.subjectCode == null || subject.subjectName == null
    }
  )){
    return res.status(400).json({message:"Wrong fomate Add failed"});
  }
  await addSubjects(subjects);
  return res.status(201).json({message:"Students data successfully added to the DB"});
})

export default admin;
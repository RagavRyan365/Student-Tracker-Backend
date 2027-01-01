//Get data from this repo
import pool from "../db/connectDB.js";

//get class code by departmaent,section and year from db
async function getClassCode(department,section,year){
    const selectClassCodeQuery = "SELECT classcode FROM classes WHERE department = $1 AND section = $2 AND year = $3";
    const classCode = await pool.query(selectClassCodeQuery,[department,section,year])
    return classCode;
}

//get students details by class code from db
// async function getStudentsByClass(classCode){
//     const selectStudentsByClassQuery = "SELECT name,reg AS registerno,rollno FROM students WHERE class = $1 ORDER BY gender DESC,name ASC";
//     const students = await pool.query(selectStudentsByClassQuery,[classCode]);
//     return students;
// }

//get subject name
async function getSubjectList(){
    const selectAllSubjectQuery = "SELECT subjectCode,subjectname FROM subjects";
    const subjects = await pool.query(selectAllSubjectQuery);
    return subjects;
}

async function checkAttendanceRecord(subjectCode,classCode){
    const checkAttendanceRecordQuery = "SELECT reg FROM attendance WHERE subject = $1 AND classcode = $2 AND date_ = NOW()::date"
    const attendanceChecker = await pool.query(checkAttendanceRecordQuery,[subjectCode,classCode]);
    if(attendanceChecker.rowCount !== 0){
        const selectStudentsRecord = "SELECT a.reg,name,rollno,status FROM attendance a JOIN students s ON s.reg = a.reg WHERE subject = $1 AND classcode = $2 AND date_ = NOW()::date"
        const studentsRecord = await pool.query(selectStudentsRecord,[subjectCode,classCode]);
        console.log(studentsRecord.rows);
        return {studentsRecord:studentsRecord,isMarked:true};
    }
    
    const selectStudentsByClassQuery = "SELECT name,reg,rollno FROM students WHERE class = $1 ORDER BY gender DESC,name ASC";
    const students = await pool.query(selectStudentsByClassQuery,[classCode]);
    console.log(students.rows);
    return {studentsRecord:students,isMarked:false};
}

export{
    getClassCode,
    getSubjectList,
    checkAttendanceRecord
}
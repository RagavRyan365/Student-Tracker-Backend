//Write Operation in this repo
import pool from "../db/connectDB.js";

async function addAttendances(classCode, subjectCode, studentsData) {
  const values = [];
  const rows = studentsData.map((student, index) => {
    const offset = index * 4;

    values.push(
      classCode,
      student.registerno,
      student.status,
      subjectCode
    );

    return `($${offset + 1}, $${offset + 2}, $${offset + 3}, $${offset + 4}, CURRENT_DATE)`;
  });

  const query = `
    INSERT INTO attendance (classcode, reg, status, subject, date_)
    VALUES ${rows.join(", ")} 
  `; // INSERT ... VALUES ($1,$2,$3,$4),($5,$6,$7,$8)... 

  await pool.query(query, values);
}

async function addStudents(students){
    const values = [];
    const rows = students.map((student,index)=>{
        const offset = index * 7;
        values.push(
            student.reg,
            student.rollno,
            student.name,
            student.phone,
            student.email,
            student.class,
            student.gender
        );
        return `($${offset+1},$${offset+2},$${offset+3},$${offset+4},$${offset+5},$${offset+6},$${offset+7})`;
    })
    const insertStudents = `INSERT INTO students (reg,rollno,name,phone,email,class,gender) VALUES ${rows.join(", ")}`;
    await pool.query(insertStudents,values);
}

async function addFaculties(faculties){
    const values = [];
    const rows = faculties.map((faculty,index)=>{
        const offset = index * 5;
        values.push(
            faculty.facultyCode,
            faculty.name,
            faculty.email,
            faculty.phone,
            faculty.subjectCode
        );
        return `($${offset+1},$${offset+2},$${offset+3},$${offset+4},$${offset+5})`;
    })
    const insertFaculties = `INSERT INTO faculties (facultycode,name,email,phone,subject) VALUES ${rows.join(", ")}`;
    await pool.query(insertFaculties,values);
}

async function addSubjects(subjects){
    const values = [];
    const rows = subjects.map((subject,index)=>{
        const offset = index * 2;
        values.push(
            subject.subjectCode,
            subject.subjectName
        );
        return `($${offset+1},$${offset+2})`;
    })
    const insertSubjects = `INSERT INTO subjects (subjectCode,subjectName) VALUES ${rows.join(", ")}`;
    await pool.query(insertSubjects,values);
}

export {
    addAttendances,
    addStudents,
    addFaculties,
    addSubjects
}
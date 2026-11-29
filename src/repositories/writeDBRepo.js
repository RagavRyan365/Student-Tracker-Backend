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

export {
    addAttendances,
    addStudents
}
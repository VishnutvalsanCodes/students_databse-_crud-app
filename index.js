import express from "express";
import mysql from "mysql2";

const port = 3000;
const app = express();
app.use(express.json());

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "cR@yM06t3",
  database: "Student_app",
});

db.getConnection((err, connection) => {
  if (err) {
    console.error({"Error happened":err});
  } else {
    console.log("Db succesfully Connected");
    connection.release();
  }
});

app.get("/", (req, res) => {
  res.send("Hello");
});


app.post('/students',(req,res)=>{
  const{name}=req.body;
  const sql ='INSERT INTO Students(name) VALUES(?)'
  db.query(sql,[name],(err,result)=>{
    if(err) throw err
    res.json({message:"student added",data:result})
  })
})


app.post('/courses',(req,res)=>{
  const{course_name ,instructor}=req.body
  const sql = 'INSERT INTO Courses(course_name ,instructor) VALUES(?,?)'
  db.query(sql,[course_name,instructor],(err,result)=>{
    if(err) throw 
    res.json({message:"Course and instructor is added",data:result})
  })
})

app.post('/enroll', (req, res) => {
  const { student_id, course_id } = req.body

  const sql = "INSERT INTO StudentCourses (student_id, course_id) VALUES (?, ?)"
  db.query(sql, [student_id, course_id], (err, result) => {
    if (err) throw err
    res.json({ message: "Student enrolled" })
  })
})

app.get('/student-courses',(req,res)=>{
  const sql =`SELECT Students.name,Courses.course_name,Courses.instructor
  FROM Students
  INNER JOIN StudentCourses
  ON student.id=StudentCourses.student_id
  INNER JOIN Courses
  on Courses.course_id=StudentCourses.course_id`

  db.query(sql,(err,result)=>{
    if(err)
      throw err
    res.json(result)
  })

})


app.listen(port,()=>{
  console.log("Server running on port",port)
})
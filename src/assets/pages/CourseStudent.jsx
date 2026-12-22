import React from 'react'
import { Link } from 'react-router-dom'

const CourseStudent = () => {
      let students = ["ali" , "imran" ,"farhan" ,"khalid"]
  return (
  <>
    <div>Course Student hai <ul>
    {students.map((stud) => <li>{stud}</li>)}
    </ul>
    </div>
    </>
  )
}

export default CourseStudent
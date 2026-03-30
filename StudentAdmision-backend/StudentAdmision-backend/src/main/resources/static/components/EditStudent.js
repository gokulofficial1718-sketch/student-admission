import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import "./EditStudent.css";
function EditStudent() {

  const [student, setStudent] = useState({  
   
    name: "",
    email: "",
    course: "",
    percentage: ""
  });

  const { id } = useParams();
  const navigate = useNavigate();

  // Load student by ID
  useEffect(() => {
    fetch(`http://localhost:8080/students/${id}`)
      .then(res => res.json())
      .then(data => setStudent(data));
  }, [id]);

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch(`http://localhost:8080/students/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(student)
    })
    .then(() => {
      alert("Updated ✅");
      navigate("/students");
    });
  };

  return (
  <div className="edit-container">
    <h2>Edit Student</h2>

    <form className="edit-form" onSubmit={handleSubmit}>
      <input
        name="name"
        value={student.name}
        onChange={handleChange}
        placeholder="Enter Name"
      />

      <input
        name="email"
        value={student.email}
        onChange={handleChange}
        placeholder="Enter Email"
      />

      <input
        name="course"
        value={student.course}
        onChange={handleChange}
        placeholder="Enter Course"
      />

      <input
        name="percentage"
        value={student.percentage}
        onChange={handleChange}
        placeholder="Enter Percentage"
      />

      <button type="submit" className="update-btn">
        Update Student
      </button>
    </form>

    <button className="back-btn" onClick={() => navigate("/students")}>
      ⬅ Back
    </button>
  </div>
);
}

export default EditStudent;
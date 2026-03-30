import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./studentform.css";
function StudentForm() {

  const navigate = useNavigate();

  const [student, setStudent] = useState({
    name: "",
    email: "",
    course: "",
    percentage: ""
  });

  // handle input change
  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  };

  // handle submit
  const handleSubmit = (e) => {
    e.preventDefault(); // ❗ stop page reload

    fetch("http://localhost:8080/students/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(student)
    })
    .then(res => res.json())
    .then(data => {
      alert("Student Added ✅");
      navigate("/students"); // go to list page
    })
    .catch(err => {
      console.error(err);
      alert("Error adding student ❌");
    });
  };

  return (
    <div className="container">
      <h2>Student Admission</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          value={student.name}
          onChange={handleChange}
          placeholder="Enter Name"
          required
        />

        <input
          name="email"
          value={student.email}
          onChange={handleChange}
          placeholder="Enter Email"
          required
        />

        <input
          name="course"
          value={student.course}
          onChange={handleChange}
          placeholder="Enter Course"
          required
        />

        <input
          name="percentage"
          value={student.percentage}
          onChange={handleChange}
          placeholder="Enter Percentage"
          required
        />

        <button type="submit">Add Student</button>
      </form>

      <button onClick={() => navigate("/students")}>
        View Student List
      </button>
    </div>
  );
}

export default StudentForm;
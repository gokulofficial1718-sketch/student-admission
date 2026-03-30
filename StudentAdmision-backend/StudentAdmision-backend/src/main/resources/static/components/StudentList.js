import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./StudentList.css";
function StudentList() {

  const [students, setStudents] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = () => {
    fetch("http://localhost:8080/students")
      .then(res => res.json())
      .then(data => setStudents(data));
  };

  // ❌ DELETE
  const deleteStudent = (id) => {
    fetch(`http://localhost:8080/students/${id}`, {
      method: "DELETE"
    })
    .then(() => {
      alert("Deleted ✅");
      loadStudents(); // refresh list
    });
  };

  return (
   
  <div className="list-container">
    <h2>Student List</h2>

    <button className="back-btn" onClick={() => navigate("/")}>
      ⬅ Back
    </button>

    {students.map((s) => (
      <div key={s.id} className="student-card">
        
        <div className="student-info">
          {s.id} | {s.name} | {s.email} | {s.course} | {s.percentage}%
        </div>

        <div className="btn-group">
          <button
            className="edit-btn"
            onClick={() => navigate(`/edit/${s.id}`)}
          >
            Edit
          </button>

          <button
            className="delete-btn"
            onClick={() => deleteStudent(s.id)}
          >
            Delete
          </button>
        </div>

      </div>
    ))}
  </div>

  );
}

export default StudentList;
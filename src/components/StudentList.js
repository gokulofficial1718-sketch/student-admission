// StudentCardList.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./StudentList.css";

function StudentList() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = () => {
    setLoading(true);
    fetch("http://localhost:8080/students")
      .then(res => res.json())
      .then(data => {
        setStudents(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error loading students:", err);
        setLoading(false);
      });
  };

  const deleteStudent = (id, name) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      fetch(`http://localhost:8080/students/${id}`, {
        method: "DELETE"
      })
      .then(() => {
        alert("✅ Student deleted successfully!");
        loadStudents(); // refresh list
      })
      .catch(err => {
        alert("❌ Error deleting student: " + err.message);
      });
    }
  };

  if (loading) {
    return (
      <div className="students-container">
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>Loading students...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="students-container">
      <div className="header-section">
        <button className="back-btn" onClick={() => navigate("/")}>
          ⬅ Back to Home
        </button>
        <h2>📋 Student Directory</h2>
      </div>

      {students.length === 0 ? (
        <div className="empty-state">
          <p>🎓 No students found. Add your first student!</p>
          <button 
            className="add-student-hint"
            onClick={() => navigate("/add")}
          >
            + Add New Student
          </button>
        </div>
      ) : (
        students.map((student) => (
          <div key={student.id} className="student-card">
            <div className="student-info">
              <div className="student-name">
                {student.name}
              </div>
              <div className="student-details">
                <span className="student-id">ID: {student.id}</span>
                <span className="student-email">{student.email}</span>
                <span className="student-course">{student.course}</span>
                <span className="student-percentage">{student.percentage}%</span>
              </div>
            </div>
            <div className="student-actions">
              <button
                className="edit-btn"
                onClick={() => navigate(`/edit/${student.id}`)}
              >
                Edit
              </button>
              <button
                className="delete-btn"
                onClick={() => deleteStudent(student.id, student.name)}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default StudentList;
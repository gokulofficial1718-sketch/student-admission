import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import StudentForm from "./components/studentForm";
import StudentList from "./components/StudentList";
import EditStudent from "./components/EditStudent";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<StudentForm />} />
        <Route path="/students" element={<StudentList />} />
        <Route path="/edit/:id" element={<EditStudent />} />
      </Routes>
    </Router>
  );
}

export default App;
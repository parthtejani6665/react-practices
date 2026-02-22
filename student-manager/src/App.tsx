import './App.css';
import { Routes, Route, Link } from "react-router-dom";
import StudentPage from "./pages/students/StudentPage";
import Home from "./pages/Home";

function App() {
  return (
    <div>
      <nav style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>
        <Link to="/" style={{ marginRight: "10px" }}>
          Home
        </Link>
        <Link to="/students">
          Students
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/students" element={<StudentPage />} />
      </Routes>
    </div>
  );
}

export default App;

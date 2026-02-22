import { useEffect, useReducer, useCallback, useMemo } from "react";
import StudentForm from "../components/StudentForm";
import StudentList from "../components/StudentList";

// 1. Student type (here, not separate file)
export interface Student {
  id: number;
  name: string;
  marks: number;
}

// 2. Action types
type Action =
  | { type: "ADD_STUDENT"; payload: Student }
  | { type: "DELETE_STUDENT"; payload: number };

// 3. Reducer (here, not separate file)
function studentReducer(state: Student[], action: Action): Student[] {
  switch (action.type) {
    case "ADD_STUDENT":
      return [...state, action.payload];

    case "DELETE_STUDENT":
      return state.filter((s) => s.id !== action.payload);

    default:
      return state;
  }
}

const STORAGE_KEY = "students";

function StudentPage() {
  const [students, dispatch] = useReducer(studentReducer, []);

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed: Student[] = JSON.parse(saved);
      parsed.forEach((s) => {
        dispatch({ type: "ADD_STUDENT", payload: s });
      });
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  }, [students]);

  // useCallback handlers
  const addStudent = useCallback((student: Student) => {
    dispatch({ type: "ADD_STUDENT", payload: student });
  }, []);

  const deleteStudent = useCallback((id: number) => {
    dispatch({ type: "DELETE_STUDENT", payload: id });
  }, []);

  // useMemo derived values
  const totalStudents = useMemo(() => {
    return students.length;
  }, [students]);

  const averageMarks = useMemo(() => {
    if (students.length === 0) return 0;
    const total = students.reduce((sum, s) => sum + s.marks, 0);
    return (total / students.length).toFixed(2);
  }, [students]);

  return (
    <div className="student-container">
      <h2>Student Management</h2>

      <p>Total Students: {totalStudents}</p>
      <p>Average Marks: {averageMarks}</p>

      <StudentForm onAdd={addStudent} />
      <StudentList students={students} onDelete={deleteStudent} />
    </div>
  );
}

export default StudentPage;

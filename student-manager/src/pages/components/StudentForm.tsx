import { useRef, useState } from "react";
import type { Student } from "../students/StudentPage";

interface Props {
  onAdd: (student: Student) => void;
}

function StudentForm({ onAdd }: Props) {
  const [name, setName] = useState("");
  const [marks, setMarks] = useState("");
  const nameRef = useRef<HTMLInputElement>(null);

  const handleAdd = () => {
    if (!name || !marks) return;

    const newStudent: Student = {
      id: Date.now(),
      name,
      marks: Number(marks),
    };

    onAdd(newStudent); 
    setName("");
    setMarks("");
    nameRef.current?.focus();
  };

  return (
    <div className="student-form">
      <input
        ref={nameRef}
        placeholder="Student Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Marks"
        value={marks}
        onChange={(e) => setMarks(e.target.value)}
      />

      <button onClick={handleAdd}>Add Student</button>
    </div>
  );
}

export default StudentForm;

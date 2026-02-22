import { useEffect, useRef } from "react";
import type { Student } from "../students/StudentPage";
import StudentItem from "./StudentItem";

interface Props {
  students: Student[];
  onDelete: (id: number) => void;
}

function StudentList({ students, onDelete }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [students]);

  return (
    <div>
      <h3>Student List</h3>

      {students.map((student) => (
        <StudentItem
          key={student.id}
          student={student}
          onDelete={onDelete}
        />
      ))}

      <div ref={bottomRef} />
    </div>
  );
}

export default StudentList;

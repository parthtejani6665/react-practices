import { memo } from "react";
import type { Student } from "../students/StudentPage";
import withTeacherOnly from "../students/withTeacherOnly";


interface Props {
  student: Student;
  onDelete: (id: number) => void;
}

// Small component only for delete button
function DeleteButton({ student, onDelete }: Props) {
  return <button onClick={() => onDelete(student.id)}>Delete</button>;
}

// Wrap with HOC
const TeacherOnlyDeleteButton = withTeacherOnly(DeleteButton);


function StudentItem({ student, onDelete }: Props) {
  return (
    <div className="student-item">
      <span>{student.name}</span>
      <span>{student.marks}</span>
      <button onClick={() => onDelete(student.id)}>Delete</button>

      <TeacherOnlyDeleteButton student={student} onDelete={onDelete} />
    </div>
  );
}

export default memo(StudentItem);

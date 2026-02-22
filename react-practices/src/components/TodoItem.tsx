import React from "react";

type TodoItemProps = {
  text: string;
  onDelete: () => void;
};

function TodoItem({ text, onDelete }: TodoItemProps) {
  console.log("🔴 TodoItem rendered:", text);

  return (
    <li>
      {text}
      <button onClick={onDelete} style={{ marginLeft: "10px" }}>
        Delete
      </button>
    </li>
  );
}

export default React.memo(TodoItem);

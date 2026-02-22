import { useEffect, useState } from "react";
import {
  addTodo,
  toggleTodo,
  removeTodo,
  updateTodo,
  fetchTodos,
} from "../store/todoSlice";
import { useAppDispatch, useAppSelector } from "../hooks/reduxHooks";

function TodoPage() {
  const [text, setText] = useState("");
  const [editId, setEditId] = useState<number | null>(null);

  const { todos, loading, error } = useAppSelector(
    (state) => state.todo
  );
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  const handleSubmit = () => {
    if (!text.trim()) return;

    if (editId) {
      dispatch(updateTodo({ id: editId, title: text }));
      setEditId(null);
    } else {
      dispatch(addTodo(text));
    }

    setText("");
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Todo Manager</h2>

        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter todo"
        />

        <button onClick={handleSubmit}>
          {editId ? "Update" : "Add"}
        </button>

        {loading && <p>Loading todos...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}

        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => dispatch(toggleTodo(todo.id))}
              />

              <span className={todo.completed ? "completed" : ""}>
                {todo.title}
              </span>

              <button
                onClick={() => {
                  setEditId(todo.id);
                  setText(todo.title);
                }}
              >
                Edit
              </button>

              <button onClick={() => dispatch(removeTodo(todo.id))}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default TodoPage;

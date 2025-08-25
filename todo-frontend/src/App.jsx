import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:9000/api/todos";

function App() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  // Fetch todos on mount
  useEffect(() => {
    fetchTodos();
  }, []);

  // Fetch all todos from DB
  const fetchTodos = async () => {
    try {
      const res = await axios.get(API_URL);
      setTodos(res.data);
    } catch (err) {
      console.error("Error fetching todos:", err.message);
    }
  };

  // Add todo
  const addTodo = async () => {
    if (!newTodo.trim()) return;
    await axios.post(API_URL, { text: newTodo });
    setNewTodo("");
    fetchTodos(); // 🔄 refresh list from DB
  };

  // Toggle complete
  const toggleTodo = async (id, completed) => {
    await axios.put(`${API_URL}/${id}`, { completed: !completed });
    fetchTodos(); // 🔄 refresh list
  };

  // Delete todo
  const deleteTodo = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    fetchTodos(); // 🔄 refresh list
  };

  // Start editing
  const startEdit = (todo) => {
    setEditId(todo._id);
    setEditText(todo.text);
  };

  // Save edit
  const saveEdit = async (id) => {
    await axios.put(`${API_URL}/${id}`, { text: editText });
    setEditId(null);
    setEditText("");
    fetchTodos(); // 🔄 refresh list
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">✅ To-Do List</h1>

      {/* Add new todo */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Enter todo"
          className="border p-2 flex-1 rounded"
        />
        <button
          onClick={addTodo}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Add
        </button>
      </div>

      {/* Todo list */}
      <ul>
        {todos.map((todo) => (
          <li
            key={todo._id}
            className="flex justify-between items-center mb-2 border-b pb-2"
          >
            {editId === todo._id ? (
              <>
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className="border p-1 flex-1 rounded"
                />
                <button
                  onClick={() => saveEdit(todo._id)}
                  className="bg-green-500 text-white px-2 py-1 rounded ml-2"
                >
                  Save
                </button>
              </>
            ) : (
              <>
                <span
                  onClick={() => toggleTodo(todo._id, todo.completed)}
                  className={`cursor-pointer flex-1 ${
                    todo.completed ? "line-through text-gray-500" : ""
                  }`}
                >
                  {todo.text}
                </span>
                <button
                  onClick={() => startEdit(todo)}
                  className="text-yellow-500 px-2"
                >
                  ✏️
                </button>
                <button
                  onClick={() => deleteTodo(todo._id)}
                  className="text-red-500"
                >
                  ❌
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

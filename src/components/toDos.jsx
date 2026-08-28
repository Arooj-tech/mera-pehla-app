import { useState } from "react";

export default function ToDos() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;

    setTodos([...todos, task]);
    setTask("");
  };

  const deleteTask = (index) => {
    setTodos(todos.filter((todo, i) => i !== index));
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">My To-Do List</h2>

      <div className="input-group mb-4">
        <input
          type="text"
          className="form-control"
          placeholder="Enter task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button className="btn btn-primary" onClick={addTask}>
          Add Task
        </button>
      </div>

      <div className="row">
        {todos.map((todo, index) => (
          <div className="col-md-4 mb-3" key={index}>
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <h5 className="card-title">Task {index + 1}</h5>

                <p className="card-text">
                  {todo}
                </p>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteTask(index)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
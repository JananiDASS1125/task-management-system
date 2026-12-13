
import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "http://localhost:5000/api/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [editingTask, setEditingTask] = useState(null);
const [searchTerm, setSearchTerm] = useState("");
const [filterStatus, setFilterStatus] = useState("All");

  // Fetch tasks from backend
  const fetchTasks = async () => {
    try {
      const response = await axios.get(API_URL);
      setTasks(response.data.tasks);
    } catch (err) {
      setError("Unable to load tasks. Please check the backend.");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add a new task
  const handleAddTask = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setError("Task title is required.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      await axios.post(API_URL, {
        title,
        description,
        priority,
        dueDate: dueDate || undefined,
      });

      setTitle("");
      setDescription("");
      setPriority("Medium");
      setDueDate("");

      await fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add task.");
    } finally {
      setLoading(false);
    }
  };

  const pending = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const inProgress = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const completed = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

// Delete a task
const handleDeleteTask = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this task?"
  );

  if (!confirmDelete) return;

  try {
    await axios.delete(`${API_URL}/${id}`);
    await fetchTasks();
  } catch (err) {
    setError(err.response?.data?.message || "Failed to delete task.");
  }
};

// Update task status
const handleStatusChange = async (id, newStatus) => {
  try {
    await axios.put(`${API_URL}/${id}`, {
      status: newStatus,
    });

    await fetchTasks();
  } catch (err) {
    setError(err.response?.data?.message || "Failed to update status.");
  }
};
const handleEditTask = async (e) => {
  e.preventDefault();

  try {
    await axios.put(`${API_URL}/${editingTask._id}`, {
      title: editingTask.title,
      description: editingTask.description,
      priority: editingTask.priority,
      dueDate: editingTask.dueDate || undefined,
    });

    setEditingTask(null);
    setError("");
    await fetchTasks();
  } catch (err) {
    setError(err.response?.data?.message || "Failed to update task.");
  }
};
const filteredTasks = tasks.filter((task) => {
  const matchesSearch = task.title
    .toLowerCase()
    .includes(searchTerm.toLowerCase());

  const matchesStatus =
    filterStatus === "All" || task.status === filterStatus;

  return matchesSearch && matchesStatus;
});


  return (
    <div className="app">
      <h1>Task Management System</h1>
      <p>Manage your tasks efficiently and stay productive.</p>

      <div className="dashboard">
        <div className="card">
          <h3>Total Tasks</h3>
          <h2>{tasks.length}</h2>
        </div>

        <div className="card">
          <h3>Pending</h3>
          <h2>{pending}</h2>
        </div>

        <div className="card">
          <h3>In Progress</h3>
          <h2>{inProgress}</h2>
        </div>

        <div className="card">
          <h3>Completed</h3>
          <h2>{completed}</h2>
        </div>
      </div>

      <section className="task-form">
        <h2>Add New Task</h2>

        <form onSubmit={handleAddTask}>
          <input
            type="text"
            placeholder="Enter task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Enter task description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="Low">Low Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="High">High Priority</option>
          </select>

          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Adding..." : "Add Task"}
          </button>
        </form>

        {error && <p className="error">{error}</p>}
      </section>
      {editingTask && (
  <section className="task-form">
    <h2>Edit Task</h2>

    <form onSubmit={handleEditTask}>
      <input
        value={editingTask.title}
        onChange={(e) =>
          setEditingTask({
            ...editingTask,
            title: e.target.value,
          })
        }
        placeholder="Task title"
        required
      />

      <textarea
        value={editingTask.description || ""}
        onChange={(e) =>
          setEditingTask({
            ...editingTask,
            description: e.target.value,
          })
        }
        placeholder="Description"
      />

      <select
        value={editingTask.priority}
        onChange={(e) =>
          setEditingTask({
            ...editingTask,
            priority: e.target.value,
          })
        }
      >
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      <input
        type="date"
        value={editingTask.dueDate}
        onChange={(e) =>
          setEditingTask({
            ...editingTask,
            dueDate: e.target.value,
          })
        }
      />

      <button type="submit">Save Changes</button>

      <button
        type="button"
        onClick={() => setEditingTask(null)}
      >
        Cancel
      </button>
    </form>
  </section>
)}
<div className="task-filters">
  <input
    type="text"
    placeholder="Search tasks..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
  />

  <select
    value={filterStatus}
    onChange={(e) => setFilterStatus(e.target.value)}
  >
    <option value="All">All Tasks</option>
    <option value="Pending">Pending</option>
    <option value="In Progress">In Progress</option>
    <option value="Completed">Completed</option>
  </select>
</div>
      <section className="task-list">
        <h2>My Tasks</h2>

        {tasks.length === 0 ? (
          <p>No tasks available. Add your first task!</p>
        ) : (
          filteredTasks.map((task) => (
  <div className="task-item" key={task._id}>
    <h3>{task.title}</h3>

    <p>{task.description}</p>

    <p>Priority: {task.priority}</p>

    <p>
      Due Date:{" "}
      {task.dueDate
        ? new Date(task.dueDate).toLocaleDateString()
        : "Not set"}
    </p>

    <label>Update Status: </label>

    <select
      value={task.status}
      onChange={(e) =>
        handleStatusChange(task._id, e.target.value)
      }
    >
      <option value="Pending">Pending</option>
      <option value="In Progress">In Progress</option>
      <option value="Completed">Completed</option>
    </select>

    <button
      onClick={() => handleDeleteTask(task._id)}
      className="delete-btn"
    >
      Delete
    </button>
    <button
  onClick={() =>
    setEditingTask({
      ...task,
      dueDate: task.dueDate
        ? task.dueDate.slice(0, 10)
        : "",
    })
  }
  className="edit-btn"
>
  Edit
</button>
  </div>
))
        )}
      </section>
    </div>
  );
}

export default App;

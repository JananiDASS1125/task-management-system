
import { useState, useEffect, useRef } from "react";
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
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Section references for navigation
  const dashboardRef = useRef(null);
  const addTaskRef = useRef(null);
  const editTaskRef = useRef(null);
  const taskListRef = useRef(null);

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

  // Scroll to edit form when editing starts
  useEffect(() => {
    if (editingTask) {
      editTaskRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [editingTask]);

  // Sidebar navigation
  const scrollToSection = (sectionRef) => {
    sectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const navigateToTasks = (status) => {
    setFilterStatus(status);
    scrollToSection(taskListRef);
  };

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
      scrollToSection(taskListRef);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add task.");
    } finally {
      setLoading(false);
    }
  };

  // Dashboard statistics
  const pending = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const inProgress = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const completed = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  // Check whether a task is overdue
  const isOverdue = (task) => {
    if (!task.dueDate || task.status === "Completed") {
      return false;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const taskDate = new Date(task.dueDate);
    taskDate.setHours(0, 0, 0, 0);

    return taskDate < today;
  };

  const overdue = tasks.filter(isOverdue).length;

  // Completion percentage
  const progressPercentage =
    tasks.length === 0
      ? 0
      : Math.round((completed / tasks.length) * 100);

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

  // Edit task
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

      setTimeout(() => {
        scrollToSection(taskListRef);
      }, 100);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update task.");
    }
  };

  // Search and status filtering
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (task.description || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    const matchesStatus =
      filterStatus === "All" || task.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className={`app-shell ${sidebarCollapsed ? "sidebar-collapsed" : ""}`}>

      {/* SIDEBAR */}
      <aside className="sidebar">

        <div className="sidebar-header">
          <div className="brand">
            <span className="brand-icon">✓</span>
            {!sidebarCollapsed && <span>TaskFlow</span>}
          </div>

          <button
            className="sidebar-toggle"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            aria-label="Toggle sidebar"
          >
            ☰
          </button>
        </div>

        <nav className="sidebar-nav">

          <p className="nav-heading">
            {!sidebarCollapsed && "MENU"}
          </p>

          <button
            className="nav-item"
            onClick={() => scrollToSection(dashboardRef)}
            title="Dashboard"
          >
            <span className="nav-icon">▦</span>
            {!sidebarCollapsed && <span>Dashboard</span>}
          </button>

          <button
            className="nav-item"
            onClick={() => scrollToSection(addTaskRef)}
            title="Add Task"
          >
            <span className="nav-icon">＋</span>
            {!sidebarCollapsed && <span>Add Task</span>}
          </button>

          <button
            className="nav-item"
            onClick={() => navigateToTasks("All")}
            title="My Tasks"
          >
            <span className="nav-icon">☷</span>
            {!sidebarCollapsed && <span>My Tasks</span>}
          </button>

          <p className="nav-heading">
            {!sidebarCollapsed && "FILTER BY STATUS"}
          </p>

          <button
            className="nav-item"
            onClick={() => navigateToTasks("Pending")}
            title="Pending"
          >
            <span className="nav-icon">◷</span>
            {!sidebarCollapsed && (
              <>
                <span>Pending</span>
                <span className="nav-count">{pending}</span>
              </>
            )}
          </button>

          <button
            className="nav-item"
            onClick={() => navigateToTasks("In Progress")}
            title="In Progress"
          >
            <span className="nav-icon">↻</span>
            {!sidebarCollapsed && (
              <>
                <span>In Progress</span>
                <span className="nav-count">{inProgress}</span>
              </>
            )}
          </button>

          <button
            className="nav-item"
            onClick={() => navigateToTasks("Completed")}
            title="Completed"
          >
            <span className="nav-icon">✓</span>
            {!sidebarCollapsed && (
              <>
                <span>Completed</span>
                <span className="nav-count">{completed}</span>
              </>
            )}
          </button>

        </nav>

        {!sidebarCollapsed && (
          <div className="sidebar-footer">
            <div className="footer-icon">✓</div>
            <div>
              <strong>Stay Productive!</strong>
              <p>One task at a time.</p>
            </div>
          </div>
        )}

      </aside>

      {/* MAIN CONTENT */}
      <main className="app-main">

        <div className="app">

          {/* HEADER */}
          <header className="page-header">
            <h1>Task Management System</h1>
            <p>Manage your tasks efficiently and stay productive.</p>
          </header>

          {/* DASHBOARD */}
          <section className="dashboard" ref={dashboardRef}>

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

            <div className="card overdue-card">
              <h3>Overdue</h3>
              <h2>{overdue}</h2>
            </div>

          </section>

          {/* COMPLETION PROGRESS */}
          <section className="progress-section">

            <div className="progress-header">
              <div>
                <h2>Task Completion Progress</h2>
                <p>Track your overall productivity.</p>
              </div>

              <strong>{progressPercentage}%</strong>
            </div>

            <div
              className="progress-track"
              role="progressbar"
              aria-valuenow={progressPercentage}
              aria-valuemin="0"
              aria-valuemax="100"
              aria-label="Task completion progress"
            >
              <div
                className="progress-fill"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>

            <p className="progress-caption">
              {completed} of {tasks.length} tasks completed
            </p>

          </section>

          {/* ADD TASK */}
          <section className="task-form" ref={addTaskRef} id="add-task">

            <h2>Add New Task</h2>

            <form onSubmit={handleAddTask}>

              <input
                type="text"
                placeholder="Enter task title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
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

          {/* EDIT TASK */}
          {editingTask && (
            <section
              className="task-form edit-form"
              ref={editTaskRef}
              id="edit-task"
            >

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
                  <option value="Low">Low Priority</option>
                  <option value="Medium">Medium Priority</option>
                  <option value="High">High Priority</option>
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

          {/* SEARCH AND FILTER */}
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

          {/* MY TASKS */}
          <section className="task-list" ref={taskListRef}>

            <h2>My Tasks</h2>

            {tasks.length === 0 ? (
              <div className="empty-state">
                <h3>No tasks available</h3>
                <p>Add your first task to get started!</p>
              </div>
            ) : filteredTasks.length === 0 ? (
              <div className="empty-state">
                <h3>No matching tasks</h3>
                <p>Try changing your search or status filter.</p>
              </div>
            ) : (

              filteredTasks.map((task) => (

                <div className="task-item" key={task._id}>

                  {/* TASK INFORMATION */}
                  <div className="task-content">

                    <div className="task-title-row">
                      <h3>{task.title}</h3>

                      {isOverdue(task) && (
                        <span className="overdue-badge">
                          Overdue
                        </span>
                      )}
                    </div>

                    <p>{task.description || "No description provided."}</p>

                  </div>

                  {/* TASK METADATA */}
                  <div className="task-meta">

                    <span
                      className={`priority-badge priority-${task.priority.toLowerCase()}`}
                    >
                      {task.priority} Priority
                    </span>

                    <span className="due-date">
                      Due Date:{" "}
                      {task.dueDate
                        ? new Date(task.dueDate).toLocaleDateString()
                        : "Not set"}
                    </span>

                  </div>

                  {/* TASK ACTIONS */}
                  <div className="task-actions">

                    <div className="status-control">

                      <label>Update Status</label>

                      <select
                        value={task.status}
                        onChange={(e) =>
                          handleStatusChange(task._id, e.target.value)
                        }
                        className={`status-select status-${task.status.toLowerCase().replace(" ", "-")}`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                      </select>

                    </div>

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

                </div>

              ))

            )}

          </section>

        </div>

      </main>

    </div>
  );
}

export default App;

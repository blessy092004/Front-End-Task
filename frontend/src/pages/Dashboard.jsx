import { useEffect, useState } from "react";
import API from "../api/api";
import { removeToken } from "../utils/auth";
import { useNavigate } from "react-router-dom";
import {
  FaSignOutAlt,
  FaPlus,
  FaTrash,
  FaSearch,
  FaMoon,
  FaSun,
  FaBell,
  FaEdit,
  FaCheckCircle,
} from "react-icons/fa";
export default function Dashboard() {
  const [profile, setProfile] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    priority: "medium",
    category: "General",
    dueDate: "",
  });
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState({ status: "", priority: "", category: "" });
  const [showMenu, setShowMenu] = useState(false);
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );
  const navigate = useNavigate();
  useEffect(() => {
    API.get("/profile")
      .then((res) => setProfile(res.data))
      .catch(() => navigate("/login"));

    API.get("/posts").then((res) => setTasks(res.data));
  }, [navigate]);
  //  Dark mode
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);
  //  Add Task
  const handleAddTask = async () => {
    if (!newTask.title.trim()) return;
    const res = await API.post("/posts", { ...newTask, completed: false });
    setTasks([...tasks, res.data]);
    setNewTask({ title: "", description: "", priority: "medium", category: "General", dueDate: "" });
  };
  //  Delete Task
  const handleDeleteTask = async (id) => {
    await API.delete(`/posts/${id}`);
    setTasks(tasks.filter((t) => t._id !== id));
  };
  // Toggle Completion
  const handleToggleComplete = async (id, completed) => {
    await API.put(`/posts/${id}`, { completed: !completed });
    setTasks(
      tasks.map((t) => (t._id === id ? { ...t, completed: !completed } : t))
    );
  };
  //  Logout
  const handleLogout = () => {
    removeToken();
    navigate("/login");
  };
  // Filter + Search
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase());
    const matchesPriority = filter.priority ? task.priority === filter.priority : true;
    const matchesStatus =
      filter.status === "completed"
        ? task.completed
        : filter.status === "pending"
        ? !task.completed
        : true;
    const matchesCategory = filter.category ? task.category === filter.category : true;
    return matchesSearch && matchesPriority && matchesStatus && matchesCategory;
  });
  //  Stats
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;
  const today = new Date().toISOString().split("T")[0];
  const dueToday = tasks.filter((t) => t.dueDate?.slice(0, 10) === today).length;
  const overdue = tasks.filter(
    (t) => t.dueDate && new Date(t.dueDate) < new Date() && !t.completed
  ).length;
  const progress = total ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-50 to-purple-100 dark:from-gray-900 dark:to-gray-800 transition-all">
      {/* Navbar */}
      <header className="bg-white dark:bg-gray-900 shadow-md p-4 flex justify-between items-center relative">
        <h1 className="text-xl font-bold text-blue-700 dark:text-blue-300">
          Assignment Dashboard
        </h1>

        <div className="flex items-center gap-4">
          {/* Dark Mode  */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full bg-gray-200 dark:bg-gray-700"
          >
            {darkMode ? <FaSun className="text-yellow-400" /> : <FaMoon />}
          </button>

          {/* Notification */}
          <div className="relative">
            <FaBell className="text-gray-600 dark:text-gray-300" />
            {dueToday > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-2">
                {dueToday}
              </span>
            )}
          </div>
          {/* Profile Avatar */}
          {profile && (
            <div className="relative">
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold hover:bg-blue-600 transition"
              >
                {profile.name.charAt(0).toUpperCase()}
              </button>

              {showMenu && (
                <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-gray-800 border rounded-lg shadow-lg p-4 z-50">
                  <div className="mb-3">
                    <p className="font-semibold text-gray-800 dark:text-gray-100">
                      {profile.name}
                    </p>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">
                      {profile.email}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">Welcome back 🎉</p>
                  </div>
                  <hr className="my-2" />
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 text-red-600 hover:text-red-800 w-full"
                  >
                    <FaSignOutAlt /> Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 p-6">
        <StatCard label="Total" value={total} color="blue" />
        <StatCard label="Completed" value={completed} color="green" />
        <StatCard label="Pending" value={pending} color="yellow" />
        <StatCard label="Overdue" value={overdue} color="red" />
        <StatCard label="Due Today" value={dueToday} color="purple" />
      </div>

      {/* Progress Bar */}
      <div className="px-6 mb-6">
        <p className="mb-1 text-gray-700 dark:text-gray-300">Overall Progress</p>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4">
          <div
            className="bg-blue-600 h-4 rounded-full"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <p className="text-sm text-gray-500 mt-1">{progress}% completed</p>
      </div>

      {/* Task Manager */}
      <div className="bg-white dark:bg-gray-900 shadow-lg rounded-2xl p-6 max-w-6xl mx-auto">
        <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-200">
          Your Tasks
        </h3>

        {/* Add Task Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 mb-4">
          <input
            value={newTask.title}
            onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
            placeholder="Task title"
            className="border rounded-lg p-2 col-span-2 dark:bg-gray-800 dark:text-white"
          />
          <select
            value={newTask.priority}
            onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
            className="border rounded-lg p-2 dark:bg-gray-800 dark:text-white"
          >
            <option value="high">High 🔴</option>
            <option value="medium">Medium 🟡</option>
            <option value="low">Low 🟢</option>
          </select>
          <select
            value={newTask.category}
            onChange={(e) => setNewTask({ ...newTask, category: e.target.value })}
            className="border rounded-lg p-2 dark:bg-gray-800 dark:text-white"
          >
            <option>General</option>
            <option>Work</option>
            <option>Academics</option>
            <option>Personal</option>
            <option>Urgent</option>
          </select>
          <input
            type="date"
            value={newTask.dueDate}
            onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
            className="border rounded-lg p-2 dark:bg-gray-800 dark:text-white"
          />
          <button
            onClick={handleAddTask}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition flex items-center gap-2 col-span-1"
          >
            <FaPlus /> Add
          </button>
        </div>

        {/* Search & Filters */}
        <div className="flex flex-wrap gap-2 mb-4">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tasks..."
            className="border rounded-lg p-2 flex-1 dark:bg-gray-800 dark:text-white"
          />
          <select
            value={filter.status}
            onChange={(e) => setFilter({ ...filter, status: e.target.value })}
            className="border rounded-lg p-2 dark:bg-gray-800 dark:text-white"
          >
            <option value="">All</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
          </select>
          <select
            value={filter.priority}
            onChange={(e) => setFilter({ ...filter, priority: e.target.value })}
            className="border rounded-lg p-2 dark:bg-gray-800 dark:text-white"
          >
            <option value="">All Priorities</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          <select
            value={filter.category}
            onChange={(e) => setFilter({ ...filter, category: e.target.value })}
            className="border rounded-lg p-2 dark:bg-gray-800 dark:text-white"
          >
            <option value="">All Categories</option>
            <option>General</option>
            <option>Work</option>
            <option>Academics</option>
            <option>Personal</option>
            <option>Urgent</option>
          </select>
        </div>

        {/* Task List */}
        <ul className="space-y-3 max-h-96 overflow-y-auto">
          {filteredTasks.map((task) => (
            <li
              key={task._id}
              className={`flex justify-between items-center p-3 rounded-lg shadow-sm border-l-4 ${
                task.priority === "high"
                  ? "border-red-500"
                  : task.priority === "medium"
                  ? "border-yellow-500"
                  : "border-green-500"
              } ${task.completed ? "opacity-50 line-through" : ""}`}
            >
              <div>
                <p className="font-semibold">{task.title}</p>
                <p className="text-sm text-gray-500">{task.category}</p>
                {task.dueDate && (
                  <p
                    className={`text-xs ${
                      new Date(task.dueDate) < new Date() && !task.completed
                        ? "text-red-500"
                        : "text-gray-400"
                    }`}
                  >
                    Due: {task.dueDate.slice(0, 10)}
                  </p>
                )}
              </div>

              <div className="flex gap-3 items-center">
                <button
                  onClick={() => handleToggleComplete(task._id, task.completed)}
                  className="text-green-500 hover:text-green-700"
                >
                  <FaCheckCircle />
                </button>
                <button
                  onClick={() => handleDeleteTask(task._id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <FaTrash />
                </button>
              </div>
            </li>
          ))}
          {filteredTasks.length === 0 && (
            <p className="text-gray-400 text-center">No tasks found</p>
          )}
        </ul>
      </div>
    </div>
  );
}
function StatCard({ label, value, color }) {
  const colorMap = {
    blue: "text-blue-600 bg-blue-100",
    green: "text-green-600 bg-green-100",
    yellow: "text-yellow-600 bg-yellow-100",
    red: "text-red-600 bg-red-100",
    purple: "text-purple-600 bg-purple-100",
  };
  return (
    <div
      className={`p-4 rounded-lg shadow bg-white dark:bg-gray-900 flex flex-col items-center ${colorMap[color]}`}
    >
      <span className="text-lg font-bold">{value}</span>
      <span className="text-sm">{label}</span>
    </div>
  );
}

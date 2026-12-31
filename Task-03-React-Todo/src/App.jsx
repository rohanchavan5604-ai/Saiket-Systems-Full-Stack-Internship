import { useEffect, useState } from "react";
import "./App.css";

function App() {
    const [tasks, setTasks] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("tasks")) || [];
        } catch {
            return [];
        }
    });

    const [input, setInput] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [filter, setFilter] = useState("all");

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [tasks]);

    const handleSubmit = (e) => {
        e.preventDefault();

        const title = input.trim();
        if (!title) return;

        if (editingId !== null) {
            setTasks(tasks.map(task =>
                task.id === editingId ? { ...task, title } : task
            ));
            setEditingId(null);
        } else {
            setTasks([
                ...tasks,
                { id: Date.now(), title, completed: false }
            ]);
        }

        setInput("");
    };

    const editTask = (task) => {
        setInput(task.title);
        setEditingId(task.id);
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter(task => task.id !== id));

        if (editingId === id) {
            setEditingId(null);
            setInput("");
        }
    };

    const toggleTask = (id) => {
        setTasks(tasks.map(task =>
            task.id === id
                ? { ...task, completed: !task.completed }
                : task
        ));
    };

    const filteredTasks = tasks.filter(task => {
        if (filter === "active") return !task.completed;
        if (filter === "completed") return task.completed;
        return true;
    });

    const completedCount = tasks.filter(task => task.completed).length;

    return (
        <div className="app">
            <div className="todo-container">

                <header className="header">
                    <span className="tag">PERSONAL TASK MANAGER</span>
                    <h1>Stay <span>Organized.</span></h1>
                    <p>Plan your day. Complete your goals.</p>
                </header>

                <div className="stats">
                    <div>
                        <h2>{tasks.length}</h2>
                        <p>Total Tasks</p>
                    </div>
                    <div>
                        <h2>{tasks.length - completedCount}</h2>
                        <p>Pending</p>
                    </div>
                    <div>
                        <h2>{completedCount}</h2>
                        <p>Completed</p>
                    </div>
                </div>

                <form className="task-form" onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="What needs to be done?"
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        maxLength="100"
                    />

                    <button type="submit">
                        {editingId !== null ? "Update Task" : "Add Task"}
                    </button>
                </form>

                <div className="filters">
                    {["all", "active", "completed"].map(value => (
                        <button
                            key={value}
                            className={filter === value ? "active" : ""}
                            onClick={() => setFilter(value)}
                        >
                            {value.charAt(0).toUpperCase() + value.slice(1)}
                        </button>
                    ))}
                </div>

                <div className="task-list">
                    {filteredTasks.length === 0 ? (
                        <div className="empty-state">
                            <h3>No tasks found</h3>
                            <p>Add a task and start organizing your day!</p>
                        </div>
                    ) : (
                        filteredTasks.map(task => (
                            <div className="task-item" key={task.id}>
                                <label className="task-content">
                                    <input
                                        type="checkbox"
                                        checked={task.completed}
                                        onChange={() => toggleTask(task.id)}
                                    />
                                    <span className={task.completed ? "completed" : ""}>
                                        {task.title}
                                    </span>
                                </label>

                                <div className="task-actions">
                                    <button
                                        type="button"
                                        onClick={() => editTask(task)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => deleteTask(task.id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <footer>
                    Built with React.js | Saiket Systems Internship
                </footer>

            </div>
        </div>
    );
}

export default App;
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "http://localhost:5001/api/users";

function App() {
    const [users, setUsers] = useState([]);
    const [form, setForm] = useState({
        name: "",
        email: "",
        age: ""
    });
    const [editId, setEditId] = useState(null);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const loadUsers = async () => {
        try {
            setLoading(true);
            const response = await axios.get(API_URL);
            setUsers(response.data.data);
            setError("");
        } catch (err) {
            setError(err.response?.data?.message || "Unable to load users");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadUsers();
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setMessage("");

        const payload = {
            ...form,
            age: Number(form.age)
        };

        try {
            if (editId) {
                await axios.put(`${API_URL}/${editId}`, payload);
                setMessage("User updated successfully!");
            } else {
                await axios.post(API_URL, payload);
                setMessage("User added successfully!");
            }

            setForm({ name: "", email: "", age: "" });
            setEditId(null);
            loadUsers();
        } catch (err) {
            setError(err.response?.data?.message || "Operation failed");
        }
    };

    const handleEdit = (user) => {
        setForm({
            name: user.name,
            email: user.email,
            age: String(user.age)
        });
        setEditId(user.id);
        setMessage("");
        setError("");
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this user?")) {
            return;
        }

        try {
            await axios.delete(`${API_URL}/${id}`);
            setMessage("User deleted successfully!");
            loadUsers();
        } catch (err) {
            setError(err.response?.data?.message || "Delete failed");
        }
    };

    const cancelEdit = () => {
        setEditId(null);
        setForm({ name: "", email: "", age: "" });
    };

    const filteredUsers = users.filter((user) =>
        `${user.name} ${user.email}`.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="app">
            <header className="header">
                <h1>User Management System</h1>
                <p>Manage your users with ease</p>
            </header>

            <main className="container">
                <section className="stats">
                    <div className="stat-card">
                        <h2>{users.length}</h2>
                        <p>Total Users</p>
                    </div>
                    <div className="stat-card">
                        <h2>{filteredUsers.length}</h2>
                        <p>Displayed Users</p>
                    </div>
                </section>

                <section className="form-card">
                    <h2>{editId ? "Update User" : "Add New User"}</h2>

                    <form onSubmit={handleSubmit}>
                        <input
                            type="text"
                            name="name"
                            placeholder="Full Name"
                            value={form.name}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="email"
                            name="email"
                            placeholder="Email Address"
                            value={form.email}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="number"
                            name="age"
                            placeholder="Age"
                            min="1"
                            value={form.age}
                            onChange={handleChange}
                            required
                        />

                        <div className="form-actions">
                            <button type="submit">
                                {editId ? "Update User" : "Add User"}
                            </button>

                            {editId && (
                                <button type="button" className="cancel-btn" onClick={cancelEdit}>
                                    Cancel
                                </button>
                            )}
                        </div>
                    </form>

                    {message && <p className="success">{message}</p>}
                    {error && <p className="error">{error}</p>}
                </section>

                <section className="users-section">
                    <div className="users-heading">
                        <h2>All Users</h2>
                        <input
                            type="search"
                            placeholder="Search users..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    {loading ? (
                        <p className="info">Loading users...</p>
                    ) : filteredUsers.length === 0 ? (
                        <p className="info">No users found.</p>
                    ) : (
                        <div className="table-wrapper">
                            <table>
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Name</th>
                                        <th>Email</th>
                                        <th>Age</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredUsers.map((user) => (
                                        <tr key={user.id}>
                                            <td>{user.id}</td>
                                            <td>{user.name}</td>
                                            <td>{user.email}</td>
                                            <td>{user.age}</td>
                                            <td>
                                                <button className="edit-btn" onClick={() => handleEdit(user)}>
                                                    Edit
                                                </button>
                                                <button className="delete-btn" onClick={() => handleDelete(user.id)}>
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>
            </main>

            <footer>
                Built with React, Node.js & MySQL | Saiket Systems Internship
            </footer>
        </div>
    );
}

export default App;
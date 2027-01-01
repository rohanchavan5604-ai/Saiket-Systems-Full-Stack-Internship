const { pool } = require("../config/db");

const validateUser = (name, email, age) => {
    if (!name || typeof name !== "string" || !name.trim()) {
        return "Name is required";
    }

    if (!email || typeof email !== "string" ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        return "Valid email is required";
    }

    if (!Number.isInteger(age) || age <= 0) {
        return "Age must be a positive integer";
    }

    return null;
};

const handleError = (res, error) => {
    console.error(error);

    if (error.code === "ER_DUP_ENTRY") {
        return res.status(409).json({
            success: false,
            message: "Email already exists"
        });
    }

    return res.status(500).json({
        success: false,
        message: "Internal server error"
    });
};

const getAllUsers = async (req, res) => {
    try {
        const [users] = await pool.execute(
            "SELECT id, name, email, age FROM users ORDER BY id"
        );

        res.status(200).json({
            success: true,
            count: users.length,
            data: users
        });
    } catch (error) {
        handleError(res, error);
    }
};

const getUserById = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isSafeInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID"
            });
        }

        const [users] = await pool.execute(
            "SELECT id, name, email, age FROM users WHERE id = ?",
            [id]
        );

        if (!users.length) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            data: users[0]
        });
    } catch (error) {
        handleError(res, error);
    }
};

const createUser = async (req, res) => {
    const { name, email, age } = req.body || {};
    const validationError = validateUser(name, email, age);

    if (validationError) {
        return res.status(400).json({
            success: false,
            message: validationError
        });
    }

    try {
        const [result] = await pool.execute(
            "INSERT INTO users (name, email, age) VALUES (?, ?, ?)",
            [name.trim(), email.trim().toLowerCase(), age]
        );

        const [users] = await pool.execute(
            "SELECT id, name, email, age FROM users WHERE id = ?",
            [result.insertId]
        );

        res.status(201).json({
            success: true,
            message: "User created successfully",
            data: users[0]
        });
    } catch (error) {
        handleError(res, error);
    }
};

const updateUser = async (req, res) => {
    const id = Number(req.params.id);
    const { name, email, age } = req.body || {};

    if (!Number.isSafeInteger(id) || id <= 0) {
        return res.status(400).json({
            success: false,
            message: "Invalid user ID"
        });
    }

    const validationError = validateUser(name, email, age);

    if (validationError) {
        return res.status(400).json({
            success: false,
            message: validationError
        });
    }

    try {
        const [existingUsers] = await pool.execute(
            "SELECT id FROM users WHERE id = ?",
            [id]
        );

        if (!existingUsers.length) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        await pool.execute(
            "UPDATE users SET name = ?, email = ?, age = ? WHERE id = ?",
            [name.trim(), email.trim().toLowerCase(), age, id]
        );

        const [users] = await pool.execute(
            "SELECT id, name, email, age FROM users WHERE id = ?",
            [id]
        );

        res.status(200).json({
            success: true,
            message: "User updated successfully",
            data: users[0]
        });
    } catch (error) {
        handleError(res, error);
    }
};

const deleteUser = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isSafeInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID"
            });
        }

        const [result] = await pool.execute(
            "DELETE FROM users WHERE id = ?",
            [id]
        );

        if (!result.affectedRows) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "User deleted successfully"
        });
    } catch (error) {
        handleError(res, error);
    }
};

module.exports = {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
};
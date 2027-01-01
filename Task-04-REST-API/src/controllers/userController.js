let users = [];
let nextId = 1;

const getAllUsers = (req, res) => {
    res.status(200).json({
        success: true,
        count: users.length,
        data: users
    });
};

const getUserById = (req, res) => {
    const id = Number(req.params.id);

    const user = users.find(user => user.id === id);

    if (!user) {
        return res.status(404).json({
            success: false,
            message: "User not found"
        });
    }

    res.status(200).json({
        success: true,
        data: user
    });
};

const createUser = (req, res) => {
    const { name, email, age } = req.body;

    if (!name?.trim() || !email?.trim() || age === undefined) {
        return res.status(400).json({
            success: false,
            message: "Name, email and age are required"
        });
    }

    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!validEmail.test(email.trim())) {
        return res.status(400).json({
            success: false,
            message: "Invalid email address"
        });
    }

    if (!Number.isInteger(age) || age <= 0) {
        return res.status(400).json({
            success: false,
            message: "Age must be a positive integer"
        });
    }

    const existingUser = users.find(
        user => user.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (existingUser) {
        return res.status(409).json({
            success: false,
            message: "Email already exists"
        });
    }

    const newUser = {
        id: nextId++,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        age
    };

    users.push(newUser);

    res.status(201).json({
        success: true,
        message: "User created successfully",
        data: newUser
    });
};

const updateUser = (req, res) => {
    const id = Number(req.params.id);
    const { name, email, age } = req.body;

    const user = users.find(user => user.id === id);

    if (!user) {
        return res.status(404).json({
            success: false,
            message: "User not found"
        });
    }

    if (!name?.trim() || !email?.trim() || age === undefined) {
        return res.status(400).json({
            success: false,
            message: "Name, email and age are required"
        });
    }

    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!validEmail.test(email.trim())) {
        return res.status(400).json({
            success: false,
            message: "Invalid email address"
        });
    }

    if (!Number.isInteger(age) || age <= 0) {
        return res.status(400).json({
            success: false,
            message: "Age must be a positive integer"
        });
    }

    const duplicateEmail = users.find(
        item => item.id !== id &&
        item.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (duplicateEmail) {
        return res.status(409).json({
            success: false,
            message: "Email already exists"
        });
    }

    user.name = name.trim();
    user.email = email.trim().toLowerCase();
    user.age = age;

    res.status(200).json({
        success: true,
        message: "User updated successfully",
        data: user
    });
};

const deleteUser = (req, res) => {
    const id = Number(req.params.id);
    const index = users.findIndex(user => user.id === id);

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: "User not found"
        });
    }

    const deletedUser = users.splice(index, 1)[0];

    res.status(200).json({
        success: true,
        message: "User deleted successfully",
        data: deletedUser
    });
};

module.exports = {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
};

import users from '../usersDb.js';

export const getAllUsers = (req, res) => {
    res.send(users);
};

export const signUp = (req, res) => {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        return res.status(400).send("All fields are required");
    }
    const newUser = {
        id: users.length + 1,
        username,
        email,
        password,
        borrowedBooks: []
    };

    users.push(newUser);
    res.status(201).send(newUser);
};

export const signIn = (req, res) => {
    const { username, password } = req.body;

    const user = users.find(u => u.username === username && u.password === password);

    if (!user) {
        return res.status(401).send("Invalid username or password");
    }

    res.send({ message: "Sign-in successful!", user });
};

export const getUserById = (req, res) => {
    const id = parseInt(req.params.id);
    const user = users.find(u => u.id === id);
    
    if (!user) {
        return res.status(404).send("User not found");
    }
    res.send(user);
};

export const updateUser = (req, res) => {
    const id = parseInt(req.params.id);
    const user = users.find(u => u.id === id);
    
    if (!user) {
        return res.status(404).send("User not found");
    }

    const { username, email, password } = req.body;
    if (username) user.username = username;
    if (email) user.email = email;
    if (password) user.password = password;

    res.send(user);
};

export const deleteUser = (req, res) => {
    const id = parseInt(req.params.id);
    const index = users.findIndex(u => u.id === id);
    
    if (index === -1) {
        return res.status(404).send("User not found");
    }

    users.splice(index, 1);
    res.send({ message: "User deleted successfully" });
};

const users = require('../usersDb'); 
exports.getAllUsers = (req, res) => {
    res.send(users);
};

exports.signUp = (req, res) => {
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

exports.signIn = (req, res) => {
    const { username, password } = req.body;

    const user = users.find(u => u.username === username && u.password === password);

    if (!user) {
        return res.status(401).send("Invalid username or password");
    }

    res.send({ message: "Sign-in successful!", user });
};
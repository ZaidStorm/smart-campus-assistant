// Login Controller

const users = [
    { email: "admin@campus.com", password: "12345" }
];

function login(req, res) {
    const { email, password } = req.body;

    const user = users.find(
        u => u.email === email && u.password === password
    );

    if (user) {
        res.send("Login Successful");
    } else {
        res.status(401).send("Invalid Credentials");
    }
}

module.exports = { login };
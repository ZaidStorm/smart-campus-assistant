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
    res.json({ message: "Login Successful", status: true });
} else {
    res.status(401).json({ message: "Invalid Credentials", status: false });
}

module.exports = { login };"// Demo PR backend commit" 

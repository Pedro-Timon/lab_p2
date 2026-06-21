const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");

const USERS = [
  { id: 1, email: "admin@test.com", password: "123" }
];

router.post("/login", (req, res) => {
  const { email, password } = req.body;

  const user = USERS.find(
    u => u.email === email && u.password === password
  );

  if (!user) {
    return res.status(401).json({ message: "Credenciais inválidas" });
  }

  const token = jwt.sign(
    { id: user.id, email: user.email },
    "secret",
    { expiresIn: "1h" }
  );

  return res.json({ token });
});

module.exports = router;
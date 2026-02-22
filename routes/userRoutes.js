const express = require("express")
const router = express.Router()

const verifyToken = require("../middleware/authMiddleware")
const { registerUser, loginUser } = require("../controllers/userController")

// Registro
router.post("/register", registerUser)

// Login
router.post("/login", loginUser)

// Verify token
router.get("/verifytoken", verifyToken, (req, res) => {
    res.json({
        message: "Token válido",
        user: req.user
    })
})

module.exports = router
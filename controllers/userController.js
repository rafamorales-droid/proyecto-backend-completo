const User = require("../models/userModel")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

// ==========================
// REGISTER USER
// ==========================
const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body

        // Validar campos
        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Todos los campos son obligatorios"
            })
        }

        // Verificar si ya existe
        const existingUser = await User.findOne({ email })
        if (existingUser) {
            return res.status(400).json({
                message: "Usuario ya existe"
            })
        }

        // Encriptar contraseña
        const hashedPassword = await bcrypt.hash(password, 10)

        // Crear usuario
        const newUser = new User({
            name,
            email,
            password: hashedPassword
        })

        await newUser.save()

        res.status(201).json({
            message: "Usuario registrado correctamente"
        })

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}


// ==========================
// LOGIN USER
// ==========================
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body

        // Validar campos
        if (!email || !password) {
            return res.status(400).json({
                message: "Email y contraseña son obligatorios"
            })
        }

        // Buscar usuario
        const user = await User.findOne({ email })
        if (!user) {
            return res.status(400).json({
                message: "Usuario no encontrado"
            })
        }

        // Comparar contraseña
        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(400).json({
                message: "Contraseña incorrecta"
            })
        }

        // Generar token
        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        )

        res.status(200).json({
            message: "Login exitoso",
            token
        })

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}


module.exports = {
    registerUser,
    loginUser
}
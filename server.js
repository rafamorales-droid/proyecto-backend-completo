const productRoutes = require("./routes/productRoutes")
const userRoutes = require("./routes/userRoutes")


require("dotenv").config()

const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api/user", userRoutes)
app.use("/api/product", productRoutes)

// MongoDB
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB conectado"))
.catch(err => console.log(err))

app.get("/", (req, res) => {
    res.send("Servidor funcionando")
})

app.listen(process.env.PORT, () => {
    console.log("Servidor corriendo en puerto " + process.env.PORT)
})
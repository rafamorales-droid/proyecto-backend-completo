const express = require("express")
const router = express.Router()

const {
    createProduct,
    getAllProducts,
    getOneProduct,
    updateProduct,
    deleteProduct
} = require("../controllers/productController")

const verifyToken = require("../middleware/authMiddleware")

router.post("/create", verifyToken, createProduct)

router.get("/readall", getAllProducts)
router.get("/readone/:id", getOneProduct)
router.put("/update/:id", updateProduct)
router.delete("/delete/:id", deleteProduct)

module.exports = router
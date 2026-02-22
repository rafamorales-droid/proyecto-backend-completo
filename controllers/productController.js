const Product = require("../models/productModel")

// ==========================
// CREAR PRODUCTO
// ==========================
const createProduct = async (req, res) => {
    try {
        const { name, description, price } = req.body

        if (!name || !description || !price) {
            return res.status(400).json({
                message: "Todos los campos son obligatorios"
            })
        }

        const newProduct = new Product({
            name,
            description,
            price,
            owner: req.user.id
        })

        await newProduct.save()

        res.status(201).json({
            message: "Producto creado correctamente"
        })

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}


// ==========================
// LEER TODOS LOS PRODUCTOS
// ==========================
const getAllProducts = async (req, res) => {
    try {
        const products = await Product.find().populate("owner", "name email")

        res.json(products)

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}


// ==========================
// LEER UN PRODUCTO
// ==========================
const getOneProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id)

        if (!product) {
            return res.status(404).json({
                message: "Producto no encontrado"
            })
        }

        res.json(product)

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}


// ==========================
// ACTUALIZAR PRODUCTO
// ==========================
const updateProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        )

        if (!product) {
            return res.status(404).json({
                message: "Producto no encontrado"
            })
        }

        res.json({
            message: "Producto actualizado",
            product
        })

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}


// ==========================
// ELIMINAR PRODUCTO
// ==========================
const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id)

        if (!product) {
            return res.status(404).json({
                message: "Producto no encontrado"
            })
        }

        res.json({
            message: "Producto eliminado"
        })

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}


module.exports = {
    createProduct,
    getAllProducts,
    getOneProduct,
    updateProduct,
    deleteProduct
}
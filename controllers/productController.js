
const Product = require('../models/Product');

// Request => /products
// Method => GET
// return all products

const getAllProducts = async (req, res) => {
   await Product.getAllProducts(req, res);
}

// Request => /product/:id
// Method => GET
// return a products by id

const getProductById = async (req, res) => {
    await Product.getProductById(req, res);
}

module.exports = {
    getAllProducts,
    getProductById
}
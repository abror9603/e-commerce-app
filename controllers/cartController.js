const Cart = require('../models/Cart');

const addToCart = async (req, res) => {
    await Cart.addToCart(req, res);
}


const removeFromCart = async (req, res) => {
    await Cart.removeFromCart(req, res);
}

const getCart = async (req, res) => {
    await Cart.getCart(req, res);
}

module.exports = {
    addToCart,
    removeFromCart,
    getCart
}
const Order = require('../models/Order');


const checkout = async (req, res) => {
    await Order.checkout(req, res);
}

module.exports = {checkout}
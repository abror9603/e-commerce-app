const {Router} = require('express');
const router = Router();

const {removeFromCart, getCart, addToCart} = require('../controllers/cartController');


router.post('/cart/add', addToCart);


router.post('/cart/remove', removeFromCart);


router.get('/cart', getCart);

module.exports = router;
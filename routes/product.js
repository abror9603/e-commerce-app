const {Router} = require('express');
const router = Router();

const {getAllProducts, getProductById} = require('../controllers/productController')

router.get('/products', getAllProducts);

router.get('/products/:id', getProductById);

module.exports = router;
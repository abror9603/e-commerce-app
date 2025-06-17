const {Router} = require('express');
const router = Router();

const {checkout} = require('../controllers/orderController');

router.post("/checkout", checkout);

module.exports = router;
const {Router} = require('express');
const router =  Router();

const {
    getLoginPage,
    getRegisterPage,
    login,
    register,
    logout
} = require("../controllers/authController")

router.get("/login", getLoginPage);

router.post("/login", login);

router.get("/register", getRegisterPage);

router.post("/register", register);

router.get("/logout", logout);

module.exports = router;
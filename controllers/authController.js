const User = require("../models/User");

// Request => /login
// Method => GET
// Get login page

const getLoginPage = (req, res) => {
  const user = new User(req, res);
  user.getLoginPage();
};

// Request => /register
// Method => GET
// Get register page

const getRegisterPage = (req, res) => {
  const user = new User(req, res);
  user.getRegisterPage();
};

// Request => /login
// Method => POST
// user enter by login

const login = async (req, res) => {
    await User.login(req, res);
};

// Request => /register
// Method => POST
// register user

const register = async (req, res) => {
    await User.register(req, res);
};

// Request => /logout
// Method => GET
// logout user

const logout = (req, res) => {
    const user = new User(req, res);
    user.logout();
};

module.exports = {
  getLoginPage,
  getRegisterPage,
  login,
  register,
  logout,
};

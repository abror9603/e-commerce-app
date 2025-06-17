const pool = require("../config/connect");
const bcrypt = require("bcrypt");

module.exports = class User {
  constructor(req, res) {
    (this.req = req), (this.res = res);
  }

  getLoginPage() {
    this.res.status(200).render("auth/login", { title: "Login page" });
  }

  getRegisterPage() {
    this.res.status(200).render("auth/register", { title: "Register page" });
  }

  logout(){
    this.req.session.destroy();
    this.res.redirect('/login');
  }

  static async login(req, res) {
    const { email, password } = req.body;

    try {
      const result = await pool.query("SELECT * FROM users WHERE email = $1", [
        email,
      ]);

      if (result.rows.length === 0) return res.send("Email mavjud emas");

      const user = result.rows[0];

      const isMatch = await bcrypt.compare(password, user.password);
      console.log(isMatch);
      if (!isMatch) return res.send("Parol noto`g`ri");

      req.session.user = {
        id: user.id,
        name: user.name,
        email: user.email,
      };

      res.redirect("/");
    } catch (error) {
      console.log(error);
      res.send("Xatolik");
    }
  }

  static async register(req, res){
    const {name, email, password} = req.body;
    const hashPassword = await bcrypt.hash(password, 10);

    try {
        await pool.query('INSERT INTO users (name, email, password) VALUES ($1, $2, $3)', [name, email, hashPassword]);
        res.redirect('/login');
    } catch (error) {
        console.log(error);
        res.send('Email allaqachon mavjud');
    }
  }
};

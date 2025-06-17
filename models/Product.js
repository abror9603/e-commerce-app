const pool = require("../config/connect");

module.exports = class Product {
  constructor() {}

  static async getAllProducts(req, res) {
    try {
      const products = await pool.query("SELECT * FROM products");
      // res.json(products.rows)
      res.render("products/index", { products: products.rows, user: req.session.user });
    } catch (error) {
      console.log(error);
    }
  }

  static async getProductById(req, res){
    try {
        const product = await pool.query('SELECT * FROM products WHERE id = $1', [req.params.id]);
        // res.json(product.rows[0])
        res.render('products/details', {product: product.rows[0], user: req.session.user});
    } catch (error) {
        console.log(error)
    }
  }
};

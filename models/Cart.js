const pool = require("../config/connect");

module.exports = class Cart {
  constructor() {}

  static async addToCart(req, res) {
    if (!req.session.user) {
      return res.status(401).redirect("/login");
    }

    const { product_id, quantity } = req.body;
    const user_id = req.session.user.id;

    try {
      const result = await pool.query("SELECT * FROM products WHERE id = $1", [
        product_id,
      ]);

      if (result.rows.length === 0) {
        res.status(404).render("404", { message: "Maxsulot topilmadi" });
      }

      const existing = await pool.query(
        "SELECT * FROM cart_items WHERE user_id = $1 AND product_id = $2",
        [user_id, product_id]
      );

      if (existing.rows.length > 0) {
        await pool.query(
          "UPDATE cart_items SET quantity = quantity + $1 WHERE user_id = $2 AND product_id = $3",
          [quantity, user_id, product_id]
        );
      } else {
        await pool.query(
          "INSERT INTO cart_items (user_id, product_id, quantity) VALUES ($1, $2, $3)",
          [user_id, product_id, quantity]
        );
      }

      const carts = await pool.query(
        "SELECT c.id, p.name, p.price, c.quantity, (p.price * c.quantity) AS total FROM cart_items c JOIN products p ON p.id = c.product_id WHERE user_id = $1",
        [user_id]
      );

      res
        .status(200)
        .render("cart/index", { cart: carts.rows, user: req.session.user });
    } catch (error) {
      console.log(error);
      res.status(500).json({ message: "Server xatosi" });
    }
  }

  static async removeFromCart(req, res) {
  // Foydalanuvchi sessiyasi borligini tekshiradi
  if (!req.session.user) {
    return res.redirect("/login");
  }

  const user_id = req.session.user.id;
  const { product_id } = req.body;

  console.log("user_id:", user_id);
  console.log("product_id:", product_id);

  try {
    // Cartdan mahsulotni o‘chirish
    await pool.query(
      `DELETE FROM cart_items WHERE user_id = $1 AND product_id = $2`,
      [user_id, product_id]
    );

    
    // Qolgan cart elementlarini olib kelish
    const result = await pool.query(
      `
      SELECT c.id, p.name, p.price, c.quantity, (p.price * c.quantity) AS total
      FROM cart_items c
      JOIN products p ON p.id = c.product_id
      WHERE c.user_id = $1
      `,
      [user_id]
    );

    // Qayta savat sahifasini ko‘rsatish
    res.status(200).render("cart/index", {
      cart: result.rows,
      user: req.session.user,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server xatosi" });
  }
}

  static async getCart(req, res) {
    if (!req.session.user) {
      return res.status(401).redirect("/login");
    }

    const user_id = req.session.user.id;

    try {
      const result = await pool.query(
        `
            SELECT c.id, p.name, p.price, c.quantity, (p.price * c.quantity) AS total
            FROM cart_items c
            JOIN products p ON p.id = c.product_id
            WHERE user_id = $1
        `,
        [user_id]
      );

      res.status(200).render("cart/index", {
        cart: result.rows,
        user: req.session.user,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server xatosi" });
    }
  }
};

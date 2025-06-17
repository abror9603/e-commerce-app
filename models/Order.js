const pool = require("../config/connect");

module.exports = class Order {
  constructor() {}

  static async checkout(req, res) {
    const user_id = req.session.user.id;

    try {
      const cart = await pool.query(
        "SELECT c.product_id, c.quantity, p.price FROM cart_items c JOIN products p ON p.id = c.product_id WHERE c.user_id = $1",
        [user_id]
      );

      if (cart.rows.length === 0) {
        return res.status(400).render('orders/index', { message: "Savatcha bo‘sh", user: req.session.user });
      }

      // Buyurtma yaratish
      const order = await pool.query(
        "INSERT INTO orders(user_id) VALUES($1) RETURNING id",
        [user_id]
      );

      const order_id = order.rows[0].id;

      // Har bir mahsulotni order_items ga qo‘shish

      for (let item of order.rows) {
        await pool.query(
          "INSERT INTO orders_items(order_id, product_id, quantity, price) VALUES ($1, $2, $3, $4)",
          [order_id, item.product_id, item.quantity, item.price]
        );
      }

      // Savatchani tozalash
      await pool.query("DELETE FROM cart_items WHERE user_id = $1", [user_id]);

      const orders = await pool.query(`
        SELECT 
          o.id AS order_id,
          o.user_id,
          o.created_at,
          oi.id AS order_item_id,
          oi.product_id,
          oi.quantity,
          oi.price
          FROM orders o JOIN orders_items oi ON o.id = oi.order_id
        `);

        console.log(orders.rows)
      res.render('orders/index', { user: req.session.user, orders: orders.rows});
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Server xatosi" });
    }
  }
};

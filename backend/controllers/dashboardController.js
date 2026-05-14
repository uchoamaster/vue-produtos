import pool from '../database/connection.js'

export const getStats = async (req, res, next) => {
  try {
    const [[{ total_products }]] = await pool.query(
      'SELECT COUNT(*) AS total_products FROM products'
    )
    const [[{ active_products }]] = await pool.query(
      "SELECT COUNT(*) AS active_products FROM products WHERE status = 'active'"
    )
    const [[{ total_stock_value }]] = await pool.query(
      "SELECT COALESCE(SUM(price * stock), 0) AS total_stock_value FROM products WHERE status = 'active'"
    )
    const [[{ low_stock }]] = await pool.query(
      "SELECT COUNT(*) AS low_stock FROM products WHERE stock <= 5 AND status = 'active'"
    )
    const [by_category] = await pool.query(
      `SELECT c.name, c.color, c.icon, COUNT(p.id) AS count
       FROM categories c
       LEFT JOIN products p ON c.id = p.category_id
       GROUP BY c.id, c.name, c.color, c.icon
       ORDER BY count DESC`
    )
    const [recent_products] = await pool.query(
      `SELECT p.id, p.name, p.price, p.stock, p.status, p.sku, p.created_at,
              c.name AS category_name, c.color AS category_color
       FROM products p
       LEFT JOIN categories c ON p.category_id = c.id
       ORDER BY p.created_at DESC
       LIMIT 6`
    )

    res.json({
      total_products,
      active_products,
      total_stock_value: parseFloat(total_stock_value),
      low_stock,
      by_category,
      recent_products,
    })
  } catch (err) {
    next(err)
  }
}

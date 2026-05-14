import pool from '../database/connection.js'

export const getCategories = async (req, res, next) => {
  try {
    const [categories] = await pool.query(
      `SELECT c.*, COUNT(p.id) AS product_count
       FROM categories c
       LEFT JOIN products p ON c.id = p.category_id
       GROUP BY c.id
       ORDER BY c.name`
    )
    res.json(categories)
  } catch (err) {
    next(err)
  }
}

export const createCategory = async (req, res, next) => {
  try {
    const { name, color, icon } = req.body
    const [result] = await pool.query(
      'INSERT INTO categories (name, color, icon) VALUES (?, ?, ?)',
      [name, color || '#6366f1', icon || 'tag']
    )
    const [rows] = await pool.query('SELECT * FROM categories WHERE id = ?', [result.insertId])
    res.status(201).json(rows[0])
  } catch (err) {
    next(err)
  }
}

export const updateCategory = async (req, res, next) => {
  try {
    const { name, color, icon } = req.body
    const [existing] = await pool.query('SELECT id FROM categories WHERE id = ?', [req.params.id])
    if (!existing.length) return res.status(404).json({ message: 'Categoria não encontrada' })

    await pool.query(
      'UPDATE categories SET name=?, color=?, icon=? WHERE id=?',
      [name, color || '#6366f1', icon || 'tag', req.params.id]
    )
    const [rows] = await pool.query('SELECT * FROM categories WHERE id = ?', [req.params.id])
    res.json(rows[0])
  } catch (err) {
    next(err)
  }
}

export const deleteCategory = async (req, res, next) => {
  try {
    const [existing] = await pool.query('SELECT id FROM categories WHERE id = ?', [req.params.id])
    if (!existing.length) return res.status(404).json({ message: 'Categoria não encontrada' })
    await pool.query('DELETE FROM categories WHERE id = ?', [req.params.id])
    res.status(204).send()
  } catch (err) {
    next(err)
  }
}

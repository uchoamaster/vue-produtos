import pool from '../database/connection.js'

export const getProducts = async (req, res, next) => {
  try {
    const { search = '', category_id, status, page = 1, limit = 12 } = req.query
    const offset = (parseInt(page) - 1) * parseInt(limit)

    const whereClauses = []
    const params = []

    if (search) {
      whereClauses.push('(p.name LIKE ? OR p.sku LIKE ? OR p.description LIKE ?)')
      params.push(`%${search}%`, `%${search}%`, `%${search}%`)
    }
    if (category_id) {
      whereClauses.push('p.category_id = ?')
      params.push(parseInt(category_id))
    }
    if (status) {
      whereClauses.push('p.status = ?')
      params.push(status)
    }

    const where = whereClauses.length > 0 ? `WHERE ${whereClauses.join(' AND ')}` : ''

    const [products] = await pool.query(
      `SELECT p.*, c.name AS category_name, c.color AS category_color
       FROM products p
       LEFT JOIN categories c ON p.category_id = c.id
       ${where}
       ORDER BY p.created_at DESC
       LIMIT ? OFFSET ?`,
      [...params, parseInt(limit), offset]
    )

    const [[{ total }]] = await pool.query(
      `SELECT COUNT(*) AS total FROM products p ${where}`,
      params
    )

    res.json({
      data: products,
      meta: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / parseInt(limit)),
      },
    })
  } catch (err) {
    next(err)
  }
}

export const getProduct = async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      `SELECT p.*, c.name AS category_name, c.color AS category_color
       FROM products p
       LEFT JOIN categories c ON p.category_id = c.id
       WHERE p.id = ?`,
      [req.params.id]
    )
    if (!rows.length) return res.status(404).json({ message: 'Produto não encontrado' })
    res.json(rows[0])
  } catch (err) {
    next(err)
  }
}

export const createProduct = async (req, res, next) => {
  try {
    const { name, description, price, stock, category_id, image_url, sku, status } = req.body
    const [result] = await pool.query(
      `INSERT INTO products (name, description, price, stock, category_id, image_url, sku, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        name,
        description || null,
        parseFloat(price),
        parseInt(stock),
        category_id || null,
        image_url || null,
        sku,
        status || 'active',
      ]
    )
    const [rows] = await pool.query(
      `SELECT p.*, c.name AS category_name, c.color AS category_color
       FROM products p LEFT JOIN categories c ON p.category_id = c.id
       WHERE p.id = ?`,
      [result.insertId]
    )
    res.status(201).json(rows[0])
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'SKU já cadastrado. Use um código único.' })
    }
    next(err)
  }
}

export const updateProduct = async (req, res, next) => {
  try {
    const { name, description, price, stock, category_id, image_url, sku, status } = req.body
    const [existing] = await pool.query('SELECT id FROM products WHERE id = ?', [req.params.id])
    if (!existing.length) return res.status(404).json({ message: 'Produto não encontrado' })

    await pool.query(
      `UPDATE products
       SET name=?, description=?, price=?, stock=?, category_id=?, image_url=?, sku=?, status=?
       WHERE id=?`,
      [
        name,
        description || null,
        parseFloat(price),
        parseInt(stock),
        category_id || null,
        image_url || null,
        sku,
        status || 'active',
        req.params.id,
      ]
    )
    const [rows] = await pool.query(
      `SELECT p.*, c.name AS category_name, c.color AS category_color
       FROM products p LEFT JOIN categories c ON p.category_id = c.id
       WHERE p.id = ?`,
      [req.params.id]
    )
    res.json(rows[0])
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'SKU já cadastrado. Use um código único.' })
    }
    next(err)
  }
}

export const deleteProduct = async (req, res, next) => {
  try {
    const [existing] = await pool.query('SELECT id FROM products WHERE id = ?', [req.params.id])
    if (!existing.length) return res.status(404).json({ message: 'Produto não encontrado' })
    await pool.query('DELETE FROM products WHERE id = ?', [req.params.id])
    res.status(204).send()
  } catch (err) {
    next(err)
  }
}

import pool from './db.js'

export async function getProducts({ supplierId, maxQuantity } = {}) {
  const conditions = []
  const values = []

  if (supplierId !== undefined) {
    conditions.push('product.supplier_id = ?')
    values.push(supplierId)
  }

  if (maxQuantity !== undefined) {
    conditions.push('product.quantity <= ?')
    values.push(maxQuantity)
  }

  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : ''

  const [rows] = await pool.query(
    `
        SELECT product.id, product.name, product.description, product.price, product.quantity, product.supplier_id, supplier.name AS supplier
        FROM product
        JOIN supplier ON product.supplier_id = supplier.id
        ${where}
        ORDER BY product.id
`,
    values
  )
  return rows
}

export async function getProduct(id) {
  const [rows] = await pool.query(
    `
        SELECT product.id, product.name, product.description, product.price, product.quantity, product.supplier_id, supplier.name AS supplier
        FROM product
        JOIN supplier ON product.supplier_id = supplier.id
        WHERE product.id = ?
        `,
    [id]
  )
  return rows[0]
}

export async function getProductSupplier(id) {
  const [rows] = await pool.query(
    `
        SELECT supplier.id, supplier.name, supplier.email
        FROM product
        JOIN supplier ON product.supplier_id = supplier.id
        WHERE product.id = ?
    `,
    [id]
  )
  return rows[0]
}

export async function getSuppliers() {
  const [rows] = await pool.query('SELECT * FROM supplier ORDER BY id')
  return rows
}

export async function addProduct(name, description, price, quantity, supplier_id) {
  const [result] = await pool.query(
    'INSERT INTO product (name, description, price, quantity, supplier_id) VALUES (?, ?, ?, ?, ?)',
    [name, description, price, quantity, supplier_id]
  )
  return result.insertId
}

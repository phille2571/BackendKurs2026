import express from 'express'
import { getProducts, getProduct, getProductSupplier, getSuppliers } from './src/queries.js'

const app = express()
const port = process.env.PORT ?? 3000
const isWholeNumber = (value) => /^\d+$/.test(value)

app.get('/api/products', async (req, res) => {
  const { supplier_id: supplierId, max_quantity: maxQuantity } = req.query

  for (const value of [supplierId, maxQuantity]) {
    if (value !== undefined && !isWholeNumber(value)) {
      return res.status(400).json({ error: `Invalid filter value ${value}` })
    }
  }
  const rows = await getProducts({ supplierId, maxQuantity })
  const products = rows.map(({ supplier, ...product }) => product)
  res.json(products)
})

app.get('/api/products/:id', async (req, res) => {
  const { id } = req.params

  if (!isWholeNumber(id)) {
    return res.status(400).json({ error: `Invalid id ${id}` })
  }

  const row = await getProduct(id)

  if (!row) {
    return res.status(404).json({ error: `Product ${id} not found` })
  }

  const { supplier, ...product } = row
  res.json(product)
})

app.get('/api/products/:id/supplier', async (req, res) => {
  const { id } = req.params

  if (!isWholeNumber(id)) {
    return res.status(400).json({ error: `Invalid id ${id}` })
  }

  const supplier = await getProductSupplier(id)

  if (!supplier) {
    return res.status(404).json({ error: `Product ${id} not found` })
  }
  res.json(supplier)
})

app.get('/api/suppliers', async (req, res) => {
  const suppliers = await getSuppliers()
  res.json(suppliers)
})

app.listen(port, () => {
  console.log(`Servern ligger på http://localhost:${port}`)
})

import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import pool from './database.js'

export async function login(username, password) {
  const [rows] = await pool.query('SELECT * FROM user WHERE username = ?', [username])
  const user = rows[0]
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return undefined
  }
  return jwt.sign({ id: user.id, username: user.username }, process.env.JWT_SECRET, {
    expiresIn: '1h',
  })
}

export function requireLogin(req, res, next) {
  const [scheme, token] = (req.get('Authorization') ?? '').split(' ')
  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ error: 'Log in first: Authorization: Bearer <token>' })
  }
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET)
  } catch {
    return res.status(401).json({ error: 'The token is wrong or has expired' })
  }
  next()
}

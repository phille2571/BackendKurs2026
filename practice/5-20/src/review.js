import pool from './database.js'

/**
 * The reviews of one user.
 * @param {number} userId
 * @returns {Promise<object[]>}
 */
export async function getReviewsOf(userId) {
  const [rows] = await pool.query('SELECT * FROM review WHERE user_id = ? ORDER BY id', [userId])
  return rows
}

/**
 * One review of the user, or undefined when there is none with that id, or it is someone else's.
 * @param {number} id
 * @param {number} userId
 * @returns {Promise<object|undefined>}
 */
export async function getReviewOf(id, userId) {
  const [rows] = await pool.query('SELECT * FROM review WHERE id = ? AND user_id = ?', [id, userId])
  return rows[0]
}

export async function addReview(userId, { film_id, stars, text = '' }) {
  const [result] = await pool.query(
    'INSERT INTO review (film_id, user_id, stars, text) VALUES (?, ?, ?, ?)',
    [film_id, userId, stars, text]
  )
  return result.insertId
}

export async function deleteReviewOf(id, userId) {
  const [result] = await pool.query('DELETE FROM review WHERE id = ? AND user_id = ?', [id, userId])
  return result.affectedRows
}

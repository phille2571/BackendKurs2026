import pool from './database.js'

export async function getFilms() {
  const [rows] = await pool.query(`
        SELECT film.id, film.title, film.year, film.rating, director.name AS director
        FROM film
        JOIN director ON film.director_id = director.id
        ORDER BY film.year, film.title
`)
  return rows
}

export async function getFilm(id) {
  const [rows] = await pool.query('SELECT * FROM film WHERE id = ?', [id])
  return rows[0]
}

export async function getDirectors() {
  const [rows] = await pool.query('SELECT * FROM director ORDER BY name')
  return rows
}

export async function searchFilms(text) {
  const pattern = `%${text}%`
  const [rows] = await pool.query('SELECT * FROM film WHERE title LIKE ? ORDER BY title', [pattern])
  return rows
}

export async function addFilm({ title, year, rating, director_id }) {
  const [result] = await pool.query(
    'INSERT INTO film (title, year, rating, director_id) VALUES (?, ?, ?, ?)',
    [title, year, rating, director_id]
  )
  return result.insertId
}

/**
 * The films that match the filter, with their director, sorted by year. A filter that is not set does not limit
 * the films, so filterFilms({}) gives all of them.
 * @param {{ directorId?: number, minRating?: number, search?: string }} filter
 * @returns {Promise<object[]>}
 */
export async function filterFilms(filter = {}) {
  const where = []
  const values = []
  if (filter.directorId !== undefined) {
    where.push('film.director_id = ?')
    values.push(filter.directorId)
  }

  if (filter.minRating !== undefined) {
    where.push('film.rating >= ?')
    values.push(filter.minRating)
  }

  if (filter.search !== undefined) {
    where.push('film.title LIKE ?')
    values.push(`%${filter.search}%`)
  }

  let sql = `
    SELECT film.id, film.title, film.year, film.rating, film.director_id, director.name AS director
    FROM film
    JOIN director ON film.director_id = director.id
  `
  if (where.length > 0) {
    sql += ' WHERE ' + where.join(' AND ')
  }
  sql += ' ORDER BY film.year, film.title'
  const [rows] = await pool.query(sql, values)
  return rows
}

/**
 * Replace every field of a film, and give the number of rows it found: 0 when there is no film with that id.
 * @param {number} id
 * @param {object} film with title, year, rating and director_id
 * @returns {Promise<number>}
 */
export async function updateFilm(id, { title, year, rating, director_id }) {
  const [result] = await pool.query(
    'UPDATE film SET title = ?, year = ?, rating = ?, director_id = ? WHERE id = ?',
    [title, year, rating, director_id, id]
  )
  return result.affectedRows
}

export async function deleteFilm(id) {
  const [result] = await pool.query('DELETE FROM film WHERE id = ?', [id])
  return result.affectedRows
}

export async function getDirector(id) {
  const [rows] = await pool.query('SELECT * FROM director WHERE id = ?', [id])
  return rows[0]
}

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

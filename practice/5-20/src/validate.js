function isText(value) {
  return typeof value === 'string' && value.trim() !== ''
}

export function validateFilm(film) {
  if (typeof film !== 'object' || film === null) {
    return 'The body must be a JSON object'
  }
  if (!isText(film.title)) {
    return 'title is required'
  }
  if (!Number.isInteger(film.year)) {
    return 'year must be a whole number'
  }
  if (film.rating !== undefined && typeof film.rating !== 'number') {
    return 'rating must be a number'
  }
  if (!Number.isInteger(film.director_id)) {
    return 'director_id must be a whole number'
  }
  return undefined
}

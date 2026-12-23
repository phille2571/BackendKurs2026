DROP TABLE IF EXISTS review;
DROP TABLE IF EXISTS film;
DROP TABLE IF EXISTS director;
DROP TABLE IF EXISTS user;

CREATE TABLE director (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(80) NOT NULL,
    country VARCHAR(80)
);

CREATE TABLE film (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(80) NOT NULL,
    year INT,
    rating DECIMAL(3, 1),
    director_id INT NOT NULL,
    FOREIGN KEY (director_id) REFERENCES director (id)
);

INSERT INTO director (name, country) VALUES
('Hayao Miyazaki', 'Japan'),
('Greta Gerwig', 'USA'),
('Ingmar Bergman', 'Sweden');

INSERT INTO film (title, year, rating, director_id) VALUES 
('Spirited Away', 2001, 8.6, 1),
('My Neighbor Totoro', 1988, 8.1, 1),
('Lady Bird', 2017, 7.4, 2),
('Little Women', 2019, 7.8, 2),
('The Seventh Seal', 1957, 8.1, 3),
('Wild Strawberries', 1957, 8.1, 3);

-- The users of the API. The passwords are bcrypt hashes of anna-password and ben-password.
CREATE TABLE user (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(40) NOT NULL UNIQUE,
  password VARCHAR(60) NOT NULL
);

INSERT INTO user (username, password) VALUES
  ('anna', '$2b$10$utCiqD6lcZRfqNWr3rWxc.a4XRjONcgR7Jwl8qzm399QXq4mvMKli'),
  ('ben', '$2b$10$BWx9GtdFeh.NfFb0YREDw.C6VBrJxII0nV4.q2s/kEPp0Eo7j20km');

  -- Each review belongs to a user, who alone can see it.
CREATE TABLE review (
  id INT AUTO_INCREMENT PRIMARY KEY,
  film_id INT NOT NULL,
  user_id INT NOT NULL,
  stars INT NOT NULL,
  text VARCHAR(200) NOT NULL DEFAULT '',
  FOREIGN KEY (film_id) REFERENCES film (id),
  FOREIGN KEY (user_id) REFERENCES user (id)
);

INSERT INTO review (film_id, user_id, stars, text) VALUES
  (1, 1, 5, 'The bathhouse!'),
  (5, 1, 4, 'Chess with Death'),
  (3, 2, 4, 'Sacramento'),
  (2, 2, 5, 'The cat bus');


DROP TABLE IF EXISTS mission;
DROP TABLE IF EXISTS agent;

CREATE TABLE agent (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(80) NOT NULL UNIQUE,
    password VARCHAR(80) NOT NULL
);

CREATE TABLE mission (
    id INT AUTO_INCREMENT PRIMARY KEY,
    codename VARCHAR(80) NOT NULL, 
    location VARCHAR(80) NOT NULL DEFAULT '',
    danger INT NOT NULL CHECK (danger BETWEEN 1 AND 5),
    briefing VARCHAR(255) NOT NULL DEFAULT '',
    agent_id INT NOT NULL,
    FOREIGN KEY (agent_id) REFERENCES agent (id)
);

INSERT INTO agent (username, password) VALUES
('alice', 'alice-password'),
('bob', 'bob-password');

INSERT INTO mission (codename, location, danger, briefing, agent_id) VALUES 
('Lisa', 'Gothenburg', 5, 'tail Seth Rydell', 1),
('Hjordis', 'Stockholm', 4, 'get close to Zabangida', 1),
('Mirage', 'Tel-Aviv', 5, 'infiltrate Hamas', 2),
('Vanguard', 'Beirut', 5, 'hunt down Hizbollah', 2);
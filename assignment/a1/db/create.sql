DROP TABLE IF EXISTS product;
DROP TABLE IF EXISTS supplier;

CREATE TABLE supplier (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY, 
    name VARCHAR(50) NOT NULL, 
    email VARCHAR(100)
);

CREATE TABLE product (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY, 
    name VARCHAR(50) NOT NULL, 
    description VARCHAR(150), 
    price DECIMAL(10,2) NOT NULL, 
    quantity INT NOT NULL, 
    supplier_id INT NOT NULL,
    FOREIGN KEY (supplier_id) REFERENCES supplier(id)
);

INSERT INTO supplier (id, name, email)
VALUES 
    (1, 'Grönsakshandlaren AB', 'gronsakshandlaren@gmail.com'),
    (2, 'Blombudet AB', 'blombudet@gmail.com');

INSERT INTO product (id, name, description, price, quantity, supplier_id)
VALUES 
    (1, 'Gurka', 'Lång och grön grönsak', 10.50, 100, 1),
    (2, 'Tomat', 'Rund och röd grönsak', 5.25, 150, 1),
    (3, 'Potatis', 'Oval och gul grönsak', 1.50, 500, 1),
    (4, 'Ros', 'Taggig och röd blomma', 25, 50, 2),
    (5, 'Tulpan', 'Slät och lila blomma', 20, 75, 2);
I will say that most of the A1 went pretty good, for me the prevoius task from the different weeks leading up to A1 helped me a ton. When I read the instructions I felt familiar with many of the tasks as we had done similar before. Therefore when I was writing the code and coming up with the solutions I often opened the the code I had written before and used it as kind of a template for A1 which felt good to have some pre-written code to get inspiration from. 

Although I used the pre-written code as help I also faced problems along the way. Somtimes I was a bit lost and did not know how to come up with a solution right away. But I will say that the recorded lectures helped me get through most of the obstacles since they brought up relevant ways of writing the needed code. Next time I get stuck like I did in this assignment I will definitely start the lectures about the part of where I am stuck to help me get familiar with what solution I need and how to write it. 

Here is the structure of my two tables: 

| supplier | CREATE TABLE `supplier` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(50) NOT NULL,
  `email` varchar(100) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci |

| product | CREATE TABLE `product` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(50) NOT NULL,
  `description` varchar(150) DEFAULT NULL,
  `price` decimal(10,2) NOT NULL,
  `quantity` int(11) NOT NULL,
  `supplier_id` int(11) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `supplier_id` (`supplier_id`),
  CONSTRAINT `1` FOREIGN KEY (`supplier_id`) REFERENCES `supplier` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci |

To relate the two tables I am using ID from supplier as 'supplier_id' in the table 'Product'.

SQL injection: 

IS when a attacker tries to manipulate SQL queries by inserting malicous SQL code via user input. This can occur when user input is instantly added to an SQL query by using interpolation or contatenation. 

If you want to prevent this you can use parameterized queries with placeholders also known as ?. The placeholders job is to separate the SQL query from the values inserted by the user. Which basically means that the user input is treated as data rather the SQL code, which prevents it from screwing up the structure of the query. 

Example from my code: 

conditions.push('product.supplier_id = ?')
    values.push(supplierId)

   


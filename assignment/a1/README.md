A1 Products and Suppliers:

Database: In this project MariaDB version 13.0.2 is used. 

The following command is used to create the database:

CREATE DATABASE a1;

Load the tables from the database by running this command in the root of the repo: 

mariadb -u student -p a1 < assignment/a1/db/create.sql

The database contains two tables: 

-supplier: stores supplier info
-product: stores product info and references supplier through the FK: supplier_id

Setup: 

create a .env file inside assignment/a1 that is based of the .env.example file. 

Start express server: 
npm run a1

start terminal program: 
npm run a1:cli

Test project: 
npm run check
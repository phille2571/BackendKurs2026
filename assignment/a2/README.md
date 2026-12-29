# A2: Agents and Missions:

## Database: 
In this project MariaDB version 13.0.2 is used. 

## Create database and tables: 

Run this from the root of the repo:

```bash
mariadb -u student -p -e "CREATE DATABASE a2"
mariadb -u student -p a2 < assignment/a2/db/create.sql
```
## Run:

```bash
npm install
cp assignment/a2/.env.example assignment/a2/.env
```

Make sure you set your database password in `assignment/a2/.env`, after that start the server:

```bash
npm run a2
```

## Test: 

With the server running, run this in a new terminal:

```bash
bash assignment/a2/curl.sh
```
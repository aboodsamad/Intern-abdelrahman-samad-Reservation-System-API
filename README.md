# Reservation System API

A REST API I built with Node.js, Express and PostgreSQL. Users can register, log in, reserve a restaurant table, cancel their reservation and see when tables are free. Admins add tables and see all users and reservations. The goal of the project is working with real business logic (business rules, data validation and scheduling). The data is stored in a PostgreSQL database so it stays after the server restarts.

## Endpoints

User routes start with /user and admin routes start with /admin

* User: POST /user/register, POST /user/login, GET /user/me, POST /user/logout, POST /user/reservation/add, DELETE /user/reservation/cancel, GET /user/reservation/user/list, GET /user/reservation/alltables, GET /user/table/reservedtime
* Admin: GET /admin/users, POST /admin/table/add, GET /admin/table/list, GET /admin/reservation/list

## Features

Passwords are hashed with bcrypt and the login returns a JWT that must be sent as Authorization: Bearer on protected routes. Logout revokes the token, and only admins can use the admin routes. The restaurant is open from 10:00 to 23:00 Lebanon time, a reservation must be in the future and the party must fit the table. Two confirmed reservations of the same table cannot overlap, which is checked in the query and enforced by a PostgreSQL exclusion constraint. Users can cancel only their own reservations, and a cancelled one is kept with the status canceled. The API returns the right status code for invalid input or a refused reservation (400), a bad token or login (401), a non admin user (403), a reservation not found (404) or a duplicate table number or booking conflict (409). The code is split into routes, middleware, controllers, services, utils and a repo folder for the SQL. The tables are created with migrations.

## Request bodies

Send the token as a Bearer token on everything except register and login. Use a future date.

POST   /user/register               { "name": "abd", "email": "abd@example.com", "password": "Example@123" }
POST   /user/login                  { "email": "abd@example.com", "password": "Example@123" }
POST   /admin/table/add             { "number": 1, "capacity": 4 }
POST   /user/reservation/add        { "table_id": 1, "party_size": 2, "start_time": "2027-01-10T12:00:00+02:00", "end_time": "2027-01-10T14:00:00+02:00" }
GET    /user/table/reservedtime     { "table_id": 1, "date": "2027-01-10" }
GET    /user/reservation/alltables  { "date": "2027-01-10" }
DELETE /user/reservation/cancel     { "reservation_id": 1 }

Other endpoints need no body. table_id is the table's id not its number.

## Built with

Node.js, Express and PostgreSQL (using the pg library), bcrypt, jsonwebtoken, validator and node-pg-migrate.

## Installation

You need Node.js 26 or newer, npm and PostgreSQL installed. Clone the repo, run npm install, and create a database called reservationdb. Create a file called .env by copying .env.example and fill in PORT, DATABASE_URL, JWT_SECRET and JWT_EXPIRES_IN. Create the tables by running npm run migrate:up. Start the server by running npm run dev. Use Postman to try the endpoints: register, log in and send the token as a Bearer token. To make a user an admin, run this SQL and log in again: UPDATE customer SET role = 'admin' WHERE email = 'your-email';

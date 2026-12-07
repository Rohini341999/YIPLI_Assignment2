# YIPLI Assignment 2 — Phonebook API

![Node.js](https://img.shields.io/badge/Node.js-Express-339933)
![MySQL](https://img.shields.io/badge/MySQL-mysql2-4479A1)
![REST](https://img.shields.io/badge/API-REST-blue)

A small Express + MySQL API for storing and retrieving phone-book contacts. It accepts a
phone number, persists it, and returns the stored list.

> **Status:** backend only assignment. No frontend is included.

---

## Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/phone` | Add a phone number |
| GET | `/listPhoneNo` | Return stored numbers |

## Data model

```sql
CREATE DATABASE Contacts;
USE Contacts;

CREATE TABLE phoneBook (
  id      INT,
  phoneNo INT
);
```

## Tech stack

- Node.js + Express 4
- MySQL via `mysql2`
- CORS, nodemon

## Run it

```bash
cd backend
npm install
# configure MySQL in mySqlConnection.js
npm start          # http://localhost:3001
```

## Security notes

- `backend/connectionsConfig.json` and `tables_info.txt` contain a real MySQL password.
  Rotate it and use environment variables.
- Add input validation and unique constraints for phone numbers.

## Repository contents

```
backend/
├── index.js
├── mySqlConnection.js
├── connectionsConfig.json
└── package.json
tables_info.txt
```

## Author

**Rohini Koli**

- GitHub: [@Rohini341999](https://github.com/Rohini341999)

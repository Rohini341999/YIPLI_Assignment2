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

1. Create the `Contacts` database and the `phoneBook` table (SQL in
   `tables_info.txt`).
2. Configure and start the API:

```bash
cd backend
npm install
cp .env.example .env    # set DB_HOST, DB_NAME, DB_USER, DB_PASSWORD
npm start               # http://localhost:3001
```

## Security notes

- Earlier commits stored a real MySQL password in `backend/connectionsConfig.json` and
  `tables_info.txt`. **Rotate that password** if you cloned the old history; the files
  are clean now but git history still has it.
- Credentials now come from `backend/.env`, which is ignored by git.
- Add input validation and unique constraints for phone numbers.

## Repository contents

```
backend/
├── index.js
├── mySqlConnection.js
├── .env.example       # copy to .env
└── package.json
tables_info.txt        # schema notes
```

## Author

**Rohini Koli**

- GitHub: [@Rohini341999](https://github.com/Rohini341999)

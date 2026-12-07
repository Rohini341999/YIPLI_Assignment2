require("dotenv").config();

module.exports = function () {
  const mysql = require("mysql2");

  if (!process.env.DB_PASSWORD) {
    throw new Error(
      "DB_PASSWORD is not set. Copy backend/.env.example to backend/.env and fill it in."
    );
  }

  const connection = mysql.createConnection({
    host: process.env.DB_HOST || "127.0.0.1",
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || "Contacts",
  });

  connection.connect(function (err) {
    if (err) {
      console.log(`connectionRequest Failed ${err}`);
    } else {
      console.log("DB connectionRequest Successful");
    }
  });

  return connection;
};

import mysql from "mysql2/promise";

export const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || "piese_auto",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "piese_auto",
  charset: "utf8mb4",
  waitForConnections: true,
  connectionLimit: 10,
});
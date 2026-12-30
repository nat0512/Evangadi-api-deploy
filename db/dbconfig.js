const mysql2 = require("mysql2");
const dbconnection = mysql2.createPool({
  user: process.env.DB_USER || process.env.USER,
  database: process.env.DB_NAME || process.env.DATABASE,
  host: process.env.DB_HOST || "127.0.0.1",
  password: process.env.DB_PASSWORD || process.env.PASSWORD,
  port: Number(process.env.DB_PORT) || 3306,
  connectionLimit: 10,
  allowPublicKeyRetrieval: true,
  ssl: process.env.DB_SSL === "true" ? { rejectUnauthorized: false } : undefined,
});

dbconnection.execute("SELECT 'test' ", (err, result) => {
  if (err) {
    console.log(err.message);
  } else {
    console.log(result);
  }
});
module.exports = dbconnection.promise()

const mysql2 = require("mysql2");

// used to run locally
// const dbconnection = mysql2.createPool({
//   user: process.env.USER,
//   database: process.env.DATABASE,
//   host: "localhost",
//   password: process.env.PASSWORD,
//   connectionLimit: 10,
//   allowPublicKeyRetrieval: true,
// });


const urlDB = `mysql://${process.env.MYSQLUSER}:${process.env.MYSQLPASSWORD}@${process.env.MYSQLHOST}:${process.env.MYSQLPORT}/${process.env.MYSQLDATABASE}`;

const connection = mysql2.createConnection(urlDB);

// Test database connection
connection.connect((err) => {
  if (err) {
    console.log("Database connection failed:", err.message);
  } else {
    console.log("Connected to Railway MySQL!");

    connection.execute("SELECT 'test' AS message", (err, result) => {
      if (err) {
        console.log(err.message);
      } else {
        console.log(result);
      }
    });
  }
});

module.exports = connection.promise();;

// used to run locally
// dbconnection.execute("SELECT 'test' ", (err, result) => {
//   if (err) {
//     console.log(err.message);
//   } else {
//     console.log(result);
//   }
// });
// module.exports = dbconnection.promise()

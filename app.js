require("dotenv").config();
const cors = require("cors");
const express = require("express");
const app = express();
app.use(cors());
app.options(/.*/, cors());
const port = Number(process.env.PORT) || 5500;
// authentication middleware
const authMiddleware = require("./middleware/authMiddleware");
app.get("/", (req, res) => {
  res.send("Welcome");
});
// json middleware to extract json data
app.use(express.json());
// user route middleware file
const userRoute = require("./routes/userRoute");
// dbconnection
const connection = require("./db/dbconfig");

// questions routes middleware file
const questionRoute = require("./routes/questionRoute");

//  questions routes middleware file
app.use("/api/questions", authMiddleware, questionRoute);
// answers routes middleware file

async function start() {
  try {
    const [result] = await connection.execute("select 'test' ");
    app.listen(port, "0.0.0.0", () => {
      console.log(`listening on port ${port}`);
    });
    console.log(result);
    console.log("database connection established");
  } catch (error) {
    console.error("Startup failed:", error);
    process.exit(1);
  }
}


app.use("/api/users", userRoute);
start();

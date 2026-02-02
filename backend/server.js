const express = require("express");
const cors    = require("cors");
const app     = express();
require("dotenv").config();
const { Pool } = require("pg");

app.use(cors({ origin: "http://localhost:3000" }));   // allow React dev server
app.use(express.json());

// Create connection between database and server
const pool = new Pool({
  host: process.env.DB_HOST || "dbs",
  user: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD || "postgres",
  database: process.env.DB_NAME || "dbs123",     
  port: process.env.DB_PORT || "5432",            
});

// Export pool so API routers can use it
module.exports.pool = pool;

// Test DB connection on startup
pool
  .connect()
  .then(() => console.log(" Connected to PostgreSQL database"))
  .catch((err) => console.error(" Database connection failed:", err.message));

const Userapp = require("./APIs/user-api");
const Empapp = require("./APIs/employee");

// Connect the API routers to server
app.use("/user-api", Userapp);
app.use("/employee", Empapp);

// Express error handler
app.use((err, req, res, next) => {
  res.status(500).send({ message: "error", payload: err.message });
});

// Assign port number
const port = process.env.PORT || 8000;
app.listen(port, () => console.log(`✅ The server is running on port ${port}`));
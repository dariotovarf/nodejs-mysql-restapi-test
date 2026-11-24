import express from "express";
import pool from "./db.js"; // Import the database connection pool
import userRoutes from "./routes/user.routes.js"; // Import the user routes
import indexRoutes from "./routes/index.route.js"; // Import the index routes

const app = express();

pool.getConnection((err, connection) => {
  if (err) {
    console.error("Error connecting to the database:", err);
    return;
  }
  console.log("Connected to the database");
});

// Middleware to parse JSON requests
app.use(express.json());

app.use(indexRoutes); // Use the index routes
app.use("/api", userRoutes); // Use the user routes

// Set the port for the server
const PORT = process.env.PORT || 3000;

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

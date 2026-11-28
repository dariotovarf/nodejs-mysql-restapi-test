import express from "express";
import userRoutes from "./routes/user.routes.js"; // Import the user routes
import indexRoutes from "./routes/index.route.js"; // Import the index routes

const app = express();

// Middleware to parse JSON requests
app.use(express.json());

app.use(indexRoutes); // Use the index routes

app.use("/api", userRoutes); // Use the user routes

app.use((req, res, next) => {
  res.status(404).send("<h1>404 Route Not Found</h1>");
});

export default app; // Export the app for use in other files
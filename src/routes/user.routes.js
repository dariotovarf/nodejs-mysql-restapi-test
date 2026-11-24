import { Router } from "express";
import pool from "../db.js"; // Import the database connection pool
import {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} from "../controllers/user.controller.js";

const router = Router();

// Define a route to fetch all users from the database
router.get("/users", getAllUsers);

// Define a route to fetch a specific user by ID from the database
router.get("/users/:id", getUserById);

// Define a route to create a new user in the database
router.post("/users", createUser);

// Define a route to update an existing user in the database
router.put("/users/:id", updateUser);

// Define a route to delete a user from the database
router.delete("/users/:id", deleteUser);

// Export the router to be used in other parts of the application
export default router;

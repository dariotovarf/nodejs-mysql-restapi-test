import Router from "express";

const router = Router();

export const indexRoutes = router.get("/", (req, res) => {
  res.send("<h1>Welcome to the Node.js MySQL REST API</h1>");
})  


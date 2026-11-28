import { Router } from "express";
import {indexRoutes} from "../controllers/index.controller.js";

const router = Router();

router.use(indexRoutes);

export default router;

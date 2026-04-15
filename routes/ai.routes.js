import express from "express";
import { getPopularDestinations } from "../controllers/popular-destinations.controller.js";
import { setBudget } from "../controllers/set-budget.controller.js";

const router = express.Router();

// FINAL URLs:
// /api/ai/popular-destinations
router.get("/popular-destinations", getPopularDestinations);

// /api/ai/set-budget
router.post("/set-budget", setBudget);

export default router;
import { Router } from "express";
import { healthCheck } from "../controllers/healthcheck.controllers.js";

const router = Router();

// - `GET /` - Health check endpoint to verify API is running
router.route("/").get(healthCheck);

export default router;
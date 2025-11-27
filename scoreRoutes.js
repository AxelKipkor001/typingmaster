import express from "express";
import { saveScore, getUserScores, leaderboard } from "../controllers/scoreController.js";

const router = express.Router();

router.post("/save", saveScore);
router.get("/user/:userId", getUserScores);
router.get("/leaderboard", leaderboard);

export default router;

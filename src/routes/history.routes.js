import express from "express";
import {
  getHistory,
  clearHistory
} from "../controllers/history.controller.js";

const router = express.Router();

router.get("/:sessionId", getHistory);
router.delete("/:sessionId", clearHistory);

export default router;

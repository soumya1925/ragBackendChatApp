import express from "express";
import { ingestDocuments } from "../controllers/ingest.controller.js";

const router = express.Router();

router.post("/", ingestDocuments);

export default router;

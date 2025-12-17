import { ingestNews } from "../services/ingest.service.js";
import { logInfo, logError } from "../utils/logger.js";

export async function ingestDocuments(req, res, next) {
  try {
    logInfo("Ingestion started");

    const count = await ingestNews();

    logInfo("Ingestion completed", {
      documents: count
    });

    res.status(200).json({
      message: "Documents ingested successfully",
      documents: count
    });
  } catch (error) {
    logError("Ingestion error", {
      error: error.message
    });
    next(error);
  }
}

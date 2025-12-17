import {
    getSessionHistory,
    clearSession
  } from "../services/redis.service.js";
  import { logInfo, logError } from "../utils/logger.js";
  
  export async function getHistory(req, res, next) {
    try {
      const { sessionId } = req.params;
  
      logInfo("History fetch requested", { sessionId });
  
      const history = await getSessionHistory(sessionId);
  
      res.status(200).json(history);
    } catch (error) {
      logError("History fetch error", {
        error: error.message
      });
      next(error);
    }
  }
  
  export async function clearHistory(req, res, next) {
    try {
      const { sessionId } = req.params;
  
      logInfo("History clear requested", { sessionId });
  
      await clearSession(sessionId);
  
      res.status(200).json({
        message: "Session history cleared"
      });
    } catch (error) {
      logError("History clear error", {
        error: error.message
      });
      next(error);
    }
  }
  
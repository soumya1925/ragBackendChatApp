// src/utils/logger.js

export function logInfo(message, meta = {}) {
    console.log(
      JSON.stringify({
        level: "INFO",
        timestamp: new Date().toISOString(),
        message,
        ...meta
      })
    );
  }
  
  export function logError(message, meta = {}) {
    console.error(
      JSON.stringify({
        level: "ERROR",
        timestamp: new Date().toISOString(),
        message,
        ...meta
      })
    );
  }
  
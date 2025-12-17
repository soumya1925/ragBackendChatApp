// src/middlewares/error.middleware.js

export function errorHandler(err, req, res, next) {
    console.error("❌ Error:", err);
  
    const statusCode = err.statusCode || err.status || 500;
    const message =
      err.message || "Internal Server Error";
  
    res.status(statusCode).json({
      success: false,
      error: message
    });
  }
  
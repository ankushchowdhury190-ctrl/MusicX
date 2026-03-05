const errorHandler = (err, req, res, next) => {
  console.error(`[ERROR] ${err.message}`);

  // YouTube API quota exceeded
  if (err.response?.status === 403) {
    return res.status(403).json({
      success: false,
      message: "YouTube API quota exceeded or invalid API key. Check your .env file.",
    });
  }

  const status = err.statusCode || err.response?.status || 500;
  res.status(status).json({
    success: false,
    message: err.message || "Internal Server Error",
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
};

const notFound = (req, res, next) => {
  const err = new Error(`Route not found: ${req.originalUrl}`);
  err.statusCode = 404;
  next(err);
};

module.exports = { errorHandler, notFound };

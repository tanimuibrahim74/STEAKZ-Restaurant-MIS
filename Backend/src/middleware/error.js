// Central error handler. Converts ApiError and known Prisma errors into
// clean JSON responses; everything else becomes a 500.
const { ApiError } = require("../utils/errors");

function notFoundHandler(_req, res) {
  res.status(404).json({ error: "Route not found" });
}

// eslint-disable-next-line no-unused-vars
function errorHandler(err, _req, res, _next) {
  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({ error: err.message });
  }

  // Prisma known request errors
  if (err.code === "P2002") {
    return res.status(409).json({ error: "Unique constraint violated" });
  }
  if (err.code === "P2025") {
    return res.status(404).json({ error: "Record not found" });
  }
  if (err.code === "P2003") {
    return res.status(409).json({ error: "Related record constraint failed" });
  }

  // eslint-disable-next-line no-console
  console.error(err);
  return res.status(500).json({ error: "Internal server error" });
}

module.exports = { notFoundHandler, errorHandler };
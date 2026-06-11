// Authentication: verify the Bearer token and attach the decoded
// identity to req.user = { userId, role, branchId }.
const { verifyToken } = require("../utils/jwt");
const { ApiError } = require("../utils/errors");

function authenticate(req, _res, next) {
  const header = req.headers.authorization || "";
  const [scheme, token] = header.split(" ");

  if (scheme !== "Bearer" || !token) {
    return next(ApiError.unauthorized("Missing or malformed Authorization header"));
  }

  try {
    const decoded = verifyToken(token);
    req.user = {
      userId: decoded.userId,
      role: decoded.role,
      branchId: decoded.branchId ?? null,
    };
    return next();
  } catch (_err) {
    return next(ApiError.unauthorized("Invalid or expired token"));
  }
}

module.exports = { authenticate };
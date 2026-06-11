// JWT helpers. The token payload carries exactly what RBAC needs:
// userId, role, and branchId (null for ADMIN / HQ_MANAGER).
const jwt = require("jsonwebtoken");
const { config } = require("../config");

function signToken(user) {
  const payload = {
    userId: user.userId,
    role: user.role,
    branchId: user.branchId ?? null,
  };
  return jwt.sign(payload, config.jwt.secret, {
    expiresIn: config.jwt.expiresIn,
  });
}

function verifyToken(token) {
  return jwt.verify(token, config.jwt.secret);
}

module.exports = { signToken, verifyToken };
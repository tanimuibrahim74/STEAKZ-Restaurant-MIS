const { asyncHandler, ApiError } = require("../utils/errors");
const prisma = require("../config/prisma");
const { comparePassword } = require("../utils/password");
const { signToken } = require("../utils/jwt");

// POST /api/auth/login
const login = asyncHandler(async (req, res) => {
const { email, password } = req.body;

if (!email || !password) {
throw ApiError.badRequest("Email and password are required");
}

const user = await prisma.user.findUnique({
where: {
email,
},
});

if (!user) {
throw ApiError.unauthorized("Invalid email or password");
}

const passwordMatches = await comparePassword(
password,
user.passwordHash
);

if (!passwordMatches) {
throw ApiError.unauthorized("Invalid email or password");
}

const token = signToken(user);

res.json({
token,
user: {
userId: user.userId,
name: user.name,
email: user.email,
role: user.role,
branchId: user.branchId,
},
});
});

// GET /api/auth/me
const me = asyncHandler(async (req, res) => {
res.json({
user: req.user,
});
});

module.exports = { login, me };

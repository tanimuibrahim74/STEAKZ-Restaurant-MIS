// Admin controller — system-wide. Use cases: Manage Users, Assign Roles,
// Manage Branches, Manage Promotions.

const { asyncHandler, ApiError } = require("../utils/errors");
const prisma = require("../config/prisma");

// ---- Users ----------------------------------------------------------------

// GET /api/admin/users
const listUsers = asyncHandler(async (_req, res) => {
  const users = await prisma.user.findMany({
    include: {
      branch: true,
    },
    orderBy: {
      userId: "asc",
    },
  });

  res.json(users);
});

// POST /api/admin/users
const createUser = asyncHandler(async (_req, _res) => {
  throw new ApiError(501, "createUser not implemented");
});

// PUT /api/admin/users/:id
const updateUser = asyncHandler(async (_req, _res) => {
  throw new ApiError(501, "updateUser not implemented");
});

// DELETE /api/admin/users/:id
const deleteUser = asyncHandler(async (_req, _res) => {
  throw new ApiError(501, "deleteUser not implemented");
});

// PATCH /api/admin/users/:id/role
const assignRole = asyncHandler(async (_req, _res) => {
  throw new ApiError(501, "assignRole not implemented");
});

// ---- Branches -------------------------------------------------------------

// GET /api/admin/branches
const listBranches = asyncHandler(async (_req, res) => {
  const branches = await prisma.branch.findMany({
    orderBy: {
      branchId: "asc",
    },
  });

  res.json(branches);
});

// POST /api/admin/branches
const createBranch = asyncHandler(async (_req, _res) => {
  throw new ApiError(501, "createBranch not implemented");
});

// PUT /api/admin/branches/:id
const updateBranch = asyncHandler(async (_req, _res) => {
  throw new ApiError(501, "updateBranch not implemented");
});

// ---- Promotions -----------------------------------------------------------

// GET /api/admin/promotions
const listPromotions = asyncHandler(async (_req, res) => {
  const promotions = await prisma.promotion.findMany({
    include: {
      branch: true,
    },
  });

  res.json(promotions);
});

// POST /api/admin/promotions
const createPromotion = asyncHandler(async (_req, _res) => {
  throw new ApiError(501, "createPromotion not implemented");
});

// PUT /api/admin/promotions/:id
const updatePromotion = asyncHandler(async (_req, _res) => {
  throw new ApiError(501, "updatePromotion not implemented");
});

// DELETE /api/admin/promotions/:id
const deletePromotion = asyncHandler(async (_req, _res) => {
  throw new ApiError(501, "deletePromotion not implemented");
});

module.exports = {
  listUsers,
  createUser,
  updateUser,
  deleteUser,
  assignRole,
  listBranches,
  createBranch,
  updateBranch,
  listPromotions,
  createPromotion,
  updatePromotion,
  deletePromotion,
};
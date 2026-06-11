// Public controller — no authentication.
// Customer use cases:
// - View Menu
// - View Menu Item
// - View Promotions
// - View Branch Locations

const { asyncHandler, ApiError } = require("../utils/errors");
const prisma = require("../config/prisma");

// GET /api/menu -> all menu items
const listMenu = asyncHandler(async (_req, res) => {
  const menuItems = await prisma.menuItem.findMany({
    orderBy: {
      menuItemId: "asc",
    },
  });

  res.json(menuItems);
});

// GET /api/menu/:id -> single menu item
const getMenuItem = asyncHandler(async (req, res) => {
  const id = parseInt(req.params.id, 10);

  const menuItem = await prisma.menuItem.findUnique({
    where: {
      menuItemId: id,
    },
  });

  if (!menuItem) {
    throw ApiError.notFound("Menu item not found");
  }

  res.json(menuItem);
});

// GET /api/promotions -> all promotions
const listPromotions = asyncHandler(async (_req, res) => {
  const promotions = await prisma.promotion.findMany({
    include: {
      branch: true,
    },
  });

  res.json(promotions);
});

// GET /api/branches -> all branches
const listBranches = asyncHandler(async (_req, res) => {
  const branches = await prisma.branch.findMany({
    orderBy: {
      branchId: "asc",
    },
  });

  res.json(branches);
});

module.exports = {
  listMenu,
  getMenuItem,
  listPromotions,
  listBranches,
};
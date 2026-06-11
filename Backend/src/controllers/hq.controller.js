// HQ Manager controller — all branches, read-only.

const { asyncHandler } = require("../utils/errors");
const prisma = require("../config/prisma");

// GET /api/hq/dashboard
const dashboard = asyncHandler(async (req, res) => {
  const totalOrders = await prisma.order.count();

  const totalBranches = await prisma.branch.count();

  const totalUsers = await prisma.user.count();

  const paidOrders = await prisma.order.count({
    where: {
      status: "PAID",
    },
  });

  res.json({
    totalOrders,
    totalBranches,
    totalUsers,
    paidOrders,
  });
});

// GET /api/hq/branches
const compareBranches = asyncHandler(async (req, res) => {
  const branches = await prisma.branch.findMany({
    include: {
      orders: true,
      users: true,
    },
  });

  const results = branches.map((branch) => ({
    branchId: branch.branchId,
    name: branch.name,
    city: branch.city,
    totalOrders: branch.orders.length,
    totalStaff: branch.users.length,
  }));

  res.json(results);
});

// GET /api/hq/reports
const reports = asyncHandler(async (req, res) => {
  const orders = await prisma.order.findMany({
    where: {
      status: "PAID",
    },
  });

  res.json({
    totalPaidOrders: orders.length,
  });
});

module.exports = {
  dashboard,
  compareBranches,
  reports,
};
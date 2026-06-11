// Branch Manager controller — branch-scoped

const { asyncHandler } = require("../utils/errors");
const prisma = require("../config/prisma");

const dashboard = asyncHandler(async (req, res) => {
  const orders = await prisma.order.count({
    where: {
      branchId: req.scopeBranchId,
    },
  });

  const staff = await prisma.user.count({
    where: {
      branchId: req.scopeBranchId,
    },
  });

  res.json({
    orders,
    staff,
  });
});

const listOrders = asyncHandler(async (req, res) => {
  const orders = await prisma.order.findMany({
    where: {
      branchId: req.scopeBranchId,
    },
    include: {
      orderItems: true,
    },
    orderBy: {
      orderId: "desc",
    },
  });

  res.json(orders);
});

const reports = asyncHandler(async (req, res) => {
  const paidOrders = await prisma.order.findMany({
    where: {
      branchId: req.scopeBranchId,
      status: "PAID",
    },
  });

  res.json({
    totalPaidOrders: paidOrders.length,
  });
});

module.exports = {
  dashboard,
  listOrders,
  reports,
};
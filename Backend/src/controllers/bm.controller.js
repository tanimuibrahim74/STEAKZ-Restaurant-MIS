const { asyncHandler } = require("../utils/errors");
const prisma = require("../config/prisma");

/* ===========================
   DASHBOARD
=========================== */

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

/* ===========================
   ORDERS
=========================== */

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

/* ===========================
   REPORTS
=========================== */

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

/* ===========================
   MENU MANAGEMENT
=========================== */

const getMenuItems = asyncHandler(async (req, res) => {
  const items = await prisma.menuItem.findMany({
    orderBy: {
      name: "asc",
    },
  });

  res.json(items);
});

const createMenuItem = asyncHandler(async (req, res) => {
  const { name, price, category, description } = req.body;

  if (!name || !price || !category) {
    return res.status(400).json({
      message: "Name, price and category are required",
    });
  }

  const item = await prisma.menuItem.create({
    data: {
      name,
      description,
      price: Number(price),
      category,
    },
  });

  res.status(201).json(item);
});

const deleteMenuItem = asyncHandler(async (req, res) => {
  const { id } = req.params;

  await prisma.menuItem.delete({
    where: {
      menuItemId: Number(id),
    },
  });

  res.json({
    message: "Menu item deleted",
  });
});

module.exports = {
  dashboard,
  listOrders,
  reports,
  getMenuItems,
  createMenuItem,
  deleteMenuItem,
};
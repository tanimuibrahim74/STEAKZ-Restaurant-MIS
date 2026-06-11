// Waiter controller — branch-scoped. Use cases: Assign Table, Create Order,
// View Order Status, Mark Order Served.

const { asyncHandler, ApiError } = require("../utils/errors");
const prisma = require("../config/prisma");
const { ORDER_STATUS } = require("../config");

// GET /api/waiter/tables -> tables in the waiter's branch
const listTables = asyncHandler(async (req, res) => {
  const tables = await prisma.restaurantTable.findMany({
    where: {
      branchId: req.scopeBranchId,
    },
    orderBy: {
      tableNumber: "asc",
    },
  });

  res.json(tables);
});

// POST /api/waiter/orders
const createOrder = asyncHandler(async (req, res) => {
  const { tableId, customerId, items } = req.body;

  if (!tableId) {
    throw new ApiError(400, "tableId is required");
  }

  if (!items || !Array.isArray(items) || items.length === 0) {
    throw new ApiError(400, "At least one item is required");
  }

  const table = await prisma.restaurantTable.findUnique({
    where: {
      tableId: Number(tableId),
    },
  });

  if (!table) {
    throw new ApiError(404, "Table not found");
  }

  if (table.branchId !== req.scopeBranchId) {
    throw new ApiError(403, "Table belongs to another branch");
  }

  const order = await prisma.order.create({
    data: {
      customerId: customerId || null,
      tableId: Number(tableId),
      branchId: req.scopeBranchId,
      waiterId: req.user.userId,

      orderItems: {
        create: items.map((item) => ({
          menuItemId: Number(item.menuItemId),
          quantity: Number(item.quantity),
        })),
      },
    },
    include: {
      orderItems: true,
    },
  });

  res.status(201).json(order);
});

// GET /api/waiter/orders
const listOrders = asyncHandler(async (req, res) => {
  const orders = await prisma.order.findMany({
    where: {
      branchId: req.scopeBranchId,
      status: {
        in: [
          ORDER_STATUS.PREPARING,
          ORDER_STATUS.READY,
        ],
      },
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

// GET /api/waiter/orders/:id
const getOrder = asyncHandler(async (req, res) => {
  const order = await prisma.order.findUnique({
    where: {
      orderId: Number(req.params.id),
    },
    include: {
      orderItems: true,
    },
  });

  if (!order) {
    throw new ApiError(404, "Order not found");
  }

  if (order.branchId !== req.scopeBranchId) {
    throw new ApiError(403, "Order belongs to another branch");
  }

  res.json(order);
});

// PATCH /api/waiter/orders/:id/served
const markServed = asyncHandler(async (req, res) => {
  const order = await prisma.order.findUnique({
    where: {
      orderId: Number(req.params.id),
    },
  });

  if (!order) {
    throw new ApiError(404, "Order not found");
  }

  if (order.branchId !== req.scopeBranchId) {
    throw new ApiError(403, "Order belongs to another branch");
  }

  if (order.status !== ORDER_STATUS.READY) {
    throw new ApiError(400, "Order is not READY");
  }

  const updated = await prisma.order.update({
    where: {
      orderId: order.orderId,
    },
    data: {
      status: ORDER_STATUS.SERVED,
    },
  });

  res.json(updated);
});

module.exports = {
  listTables,
  createOrder,
  listOrders,
  getOrder,
  markServed,
};
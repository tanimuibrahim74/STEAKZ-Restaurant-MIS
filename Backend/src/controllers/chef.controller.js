// Chef controller — branch-scoped. Use cases: View Orders, Mark Order
// Preparing, Mark Order Ready.

const { asyncHandler, ApiError } = require("../utils/errors");
const prisma = require("../config/prisma");
const { ORDER_STATUS } = require("../config");

// GET /api/chef/orders -> branch orders at PENDING / PREPARING
const listOrders = asyncHandler(async (req, res) => {
  const orders = await prisma.order.findMany({
    where: {
      branchId: req.scopeBranchId,
      status: {
        in: [ORDER_STATUS.PENDING, ORDER_STATUS.PREPARING],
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

// GET /api/chef/orders/:id -> order detail with items + menu names
const getOrder = asyncHandler(async (req, res) => {
  const order = await prisma.order.findUnique({
    where: {
      orderId: Number(req.params.id),
    },
    include: {
      orderItems: {
        include: {
          menuItem: true,
        },
      },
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

// PATCH /api/chef/orders/:id/preparing -> PENDING transitions to PREPARING
const markPreparing = asyncHandler(async (req, res) => {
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

  if (order.status !== ORDER_STATUS.PENDING) {
    throw new ApiError(400, "Order is not PENDING");
  }

  const updated = await prisma.order.update({
    where: {
      orderId: order.orderId,
    },
    data: {
      status: ORDER_STATUS.PREPARING,
    },
  });

  res.json(updated);
});

// PATCH /api/chef/orders/:id/ready -> PREPARING transitions to READY
const markReady = asyncHandler(async (req, res) => {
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

  if (order.status !== ORDER_STATUS.PREPARING) {
    throw new ApiError(400, "Order is not PREPARING");
  }

  const updated = await prisma.order.update({
    where: {
      orderId: order.orderId,
    },
    data: {
      status: ORDER_STATUS.READY,
    },
  });

  res.json(updated);
});

module.exports = {
  listOrders,
  getOrder,
  markPreparing,
  markReady,
};

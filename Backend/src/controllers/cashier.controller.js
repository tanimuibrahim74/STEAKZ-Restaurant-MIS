// Cashier controller — branch-scoped. Use cases: Process Payment, Generate
// Receipt (include), Download Receipt. Plus implied read of payable orders.

const { asyncHandler, ApiError } = require("../utils/errors");
const prisma = require("../config/prisma");
const { ORDER_STATUS } = require("../config");

// GET /api/cashier/orders -> branch orders at SERVED (ready to pay)
const listPayableOrders = asyncHandler(async (req, res) => {
  const orders = await prisma.order.findMany({
    where: {
      branchId: req.scopeBranchId,
      status: ORDER_STATUS.SERVED,
    },
    include: {
      orderItems: true,
    },
  });

  res.json(orders);
});

// GET /api/cashier/orders/:id -> order detail with total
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

  let total = 0;

  for (const item of order.orderItems) {
    total += item.quantity * item.menuItem.price;
  }

  res.json({
    ...order,
    total,
  });
});

// POST /api/cashier/payment
// Body: { orderId, amount }
const processPayment = asyncHandler(async (req, res) => {
  const { orderId, amount } = req.body;

  const order = await prisma.order.findUnique({
    where: {
      orderId: Number(orderId),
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

  if (order.status !== ORDER_STATUS.SERVED) {
    throw new ApiError(400, "Order is not SERVED");
  }

  const payment = await prisma.payment.create({
    data: {
      amount: Number(amount),
      orderId: order.orderId,
      cashierId: req.user.userId,
    },
  });

  const receipt = await prisma.receipt.create({
    data: {
      paymentId: payment.paymentId,
    },
  });

  await prisma.order.update({
    where: {
      orderId: order.orderId,
    },
    data: {
      status: ORDER_STATUS.PAID,
    },
  });

  res.status(201).json({
    payment,
    receipt,
  });
});

// GET /api/cashier/receipt/:id -> receipt detail (JSON)
const getReceipt = asyncHandler(async (req, res) => {
  const receipt = await prisma.receipt.findUnique({
    where: {
      receiptId: Number(req.params.id),
    },
    include: {
      payment: {
        include: {
          order: true,
        },
      },
    },
  });

  if (!receipt) {
    throw new ApiError(404, "Receipt not found");
  }

  res.json(receipt);
});

// GET /api/cashier/receipt/:id/pdf -> downloadable PDF
const downloadReceipt = asyncHandler(async (_req, _res) => {
  throw new ApiError(501, "PDF download not implemented yet");
});

module.exports = {
  listPayableOrders,
  getOrder,
  processPayment,
  getReceipt,
  downloadReceipt,
};
// Admin controller — system-wide

const { asyncHandler, ApiError } = require("../utils/errors");
const prisma = require("../config/prisma");
const bcrypt = require("bcryptjs");

/* ===========================
   USERS
=========================== */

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

const createUser = asyncHandler(async (req, res) => {
  const {
    name,
    email,
    password,
    role,
    branchId,
  } = req.body;

  const existingUser = await prisma.user.findUnique({
    where: {
      email,
    },
  });

  if (existingUser) {
    throw new ApiError(
      400,
      "User already exists"
    );
  }

  const passwordHash = await bcrypt.hash(
    password || "Steakz@2025",
    10
  );

  const user = await prisma.user.create({
    data: {
      name,
      email,
      passwordHash,
      role,
      branchId: branchId
        ? Number(branchId)
        : null,
    },
  });

  res.status(201).json(user);
});

const updateUser = asyncHandler(async (_req, _res) => {
  throw new ApiError(
    501,
    "updateUser not implemented"
  );
});

const deleteUser = asyncHandler(async (req, res) => {
  const { id } = req.params;

  await prisma.user.delete({
    where: {
      userId: Number(id),
    },
  });

  res.json({
    message: "User deleted",
  });
});

const assignRole = asyncHandler(async (_req, _res) => {
  throw new ApiError(
    501,
    "assignRole not implemented"
  );
});

/* ===========================
   BRANCHES
=========================== */

const listBranches = asyncHandler(async (_req, res) => {
  const branches = await prisma.branch.findMany({
    orderBy: {
      branchId: "asc",
    },
  });

  res.json(branches);
});

const createBranch = asyncHandler(async (req, res) => {
  const { name, city, address } = req.body;

  const branch = await prisma.branch.create({
    data: {
      name,
      city,
      address,
    },
  });

  res.status(201).json(branch);
});

const updateBranch = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { name, city, address } = req.body;

  const branch = await prisma.branch.update({
    where: {
      branchId: Number(id),
    },
    data: {
      name,
      city,
      address,
    },
  });

  res.json(branch);
});

const deleteBranch = asyncHandler(async (req, res) => {
  const { id } = req.params;

  await prisma.branch.delete({
    where: {
      branchId: Number(id),
    },
  });

  res.json({
    message: "Branch deleted",
  });
});

/* ===========================
   PROMOTIONS
=========================== */

const listPromotions = asyncHandler(async (_req, res) => {
  const promotions =
    await prisma.promotion.findMany({
      include: {
        branch: true,
      },
    });

  res.json(promotions);
});

const createPromotion = asyncHandler(
  async (req, res) => {
    const {
      title,
      description,
      branchId,
    } = req.body;

    const promotion =
      await prisma.promotion.create({
        data: {
          title,
          description,
          branchId: Number(branchId),
        },
      });

    res.status(201).json(promotion);
  }
);

const updatePromotion = asyncHandler(
  async (_req, _res) => {
    throw new ApiError(
      501,
      "updatePromotion not implemented"
    );
  }
);

const deletePromotion = asyncHandler(
  async (req, res) => {
    const { id } = req.params;

    await prisma.promotion.delete({
      where: {
        promotionId: Number(id),
      },
    });

    res.json({
      message: "Promotion deleted",
    });
  }
);

module.exports = {
  listUsers,
  createUser,
  updateUser,
  deleteUser,
  assignRole,

  listBranches,
  createBranch,
  updateBranch,
  deleteBranch,

  listPromotions,
  createPromotion,
  updatePromotion,
  deletePromotion,
};
// =============================================================================
// STEAKZ Restaurant MIS — Seed Data (Phase 1)
// Seeds: 7 branches, menu items, restaurant tables, 1 Admin,
// 1 HQ Manager, and per-branch Branch Manager, Waiter, Chef, and Cashier.
// =============================================================================

const { PrismaClient, Role } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

const DEFAULT_PASSWORD = "Steakz@2025";

const BRANCHES = [
  { name: "Steakz London", city: "London", address: "14 Bishopsgate, London EC2N 4AJ" },
  { name: "Steakz Manchester", city: "Manchester", address: "30 Deansgate, Manchester M3 4LY" },
  { name: "Steakz Birmingham", city: "Birmingham", address: "5 Brindleyplace, Birmingham B1 2JB" },
  { name: "Steakz Liverpool", city: "Liverpool", address: "1 Albert Dock, Liverpool L3 4AF" },
  { name: "Steakz Leeds", city: "Leeds", address: "25 Boar Lane, Leeds LS1 5DA" },
  { name: "Steakz Bristol", city: "Bristol", address: "9 Corn Street, Bristol BS1 1HT" },
  { name: "Steakz Glasgow", city: "Glasgow", address: "200 Buchanan Street, Glasgow G1 2GF" },
];

const slug = (city) => city.toLowerCase().replace(/[^a-z]/g, "");

async function main() {
  console.log("Seeding Steakz database…");

  const passwordHash = await bcrypt.hash(DEFAULT_PASSWORD, 10);

  // Clear existing data
  await prisma.receipt.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.promotion.deleteMany();
  await prisma.restaurantTable.deleteMany();
  await prisma.menuItem.deleteMany();
  await prisma.customer.deleteMany();
  await prisma.user.deleteMany();
  await prisma.branch.deleteMany();

  // 1) Branches
  const branches = [];

  for (const b of BRANCHES) {
    branches.push(await prisma.branch.create({ data: b }));
  }

  console.log(`  ${branches.length} branches created.`);

  // 2) Restaurant Tables
  for (const branch of branches) {
    await prisma.restaurantTable.createMany({
      data: [
        { tableNumber: "T1", branchId: branch.branchId },
        { tableNumber: "T2", branchId: branch.branchId },
        { tableNumber: "T3", branchId: branch.branchId },
        { tableNumber: "T4", branchId: branch.branchId },
        { tableNumber: "T5", branchId: branch.branchId },
      ],
    });
  }

  console.log(`  ${branches.length * 5} restaurant tables created.`);

// 3) Menu Items
await prisma.menuItem.createMany({
  data: [

    // STARTERS
    {
      name: "Garlic Bread",
      price: 5.99,
      category: "STARTER",
    },
    {
      name: "Chicken Wings",
      price: 8.99,
      category: "STARTER",
    },
    {
      name: "Calamari",
      price: 9.99,
      category: "STARTER",
    },

    // PREMIUM STEAKS
    {
      name: "Ribeye Steak",
      price: 24.99,
      category: "MAIN",
    },
    {
      name: "Sirloin Steak",
      price: 21.99,
      category: "MAIN",
    },
    {
      name: "Fillet Steak",
      price: 28.99,
      category: "MAIN",
    },
    {
      name: "Tomahawk Steak",
      price: 49.99,
      category: "MAIN",
    },
    {
      name: "Wagyu Steak",
      price: 69.99,
      category: "MAIN",
    },
    {
      name: "T-Bone Steak",
      price: 39.99,
      category: "MAIN",
    },
    {
      name: "Rump Steak",
      price: 22.99,
      category: "MAIN",
    },

    // BURGERS
    {
      name: "Chicken Burger",
      price: 12.99,
      category: "MAIN",
    },
    {
      name: "Classic Beef Burger",
      price: 13.99,
      category: "MAIN",
    },
    {
      name: "Cheese Burger",
      price: 14.99,
      category: "MAIN",
    },
    {
      name: "Bacon Burger",
      price: 15.99,
      category: "MAIN",
    },
    {
      name: "Wagyu Burger",
      price: 19.99,
      category: "MAIN",
    },

    // SIDES
    {
      name: "French Fries",
      price: 4.99,
      category: "SIDE",
    },
    {
      name: "Sweet Potato Fries",
      price: 5.99,
      category: "SIDE",
    },
    {
      name: "Onion Rings",
      price: 5.99,
      category: "SIDE",
    },
    {
      name: "Mac and Cheese",
      price: 6.99,
      category: "SIDE",
    },

    // DESSERTS
    {
      name: "Cheesecake",
      price: 6.99,
      category: "DESSERT",
    },
    {
      name: "Chocolate Brownie",
      price: 5.99,
      category: "DESSERT",
    },
    {
      name: "Chocolate Lava Cake",
      price: 7.99,
      category: "DESSERT",
    },
    {
      name: "Vanilla Ice Cream",
      price: 4.99,
      category: "DESSERT",
    },

    // DRINKS
    {
      name: "Coca-Cola",
      price: 2.99,
      category: "DRINK",
    },
    {
      name: "Fresh Juice",
      price: 3.99,
      category: "DRINK",
    },
    {
      name: "Coffee",
      price: 2.99,
      category: "DRINK",
    },
    {
      name: "Tea",
      price: 2.49,
      category: "DRINK",
    },
    {
      name: "Soft Drinks",
      price: 3.49,
      category: "DRINK",
    },
    {
      name: "Still Water",
      price: 2.49,
      category: "DRINK",
    },
    {
      name: "Sparkling Water",
      price: 2.99,
      category: "DRINK",
    },

  ],
});

console.log("  28 menu items created.");
  // Promotions
await prisma.promotion.createMany({
  data: [
    {
      title: "Burger Tuesday",
      description: "Buy 1 Chicken Burger, Get 1 Free",
      branchId: branches[0].branchId,
    },
    {
      title: "Steak Night",
      description: "20% Off All Steaks",
      branchId: branches[1].branchId,
    },
    {
      title: "Family Meal Deal",
      description: "4 Meals + Drinks for £49.99",
      branchId: branches[2].branchId,
    },
  ],
});

console.log("  3 promotions created.");

  // 4) Admin
  await prisma.user.create({
    data: {
      name: "System Administrator",
      email: "admin@steakz.com",
      passwordHash,
      role: Role.ADMIN,
    },
  });

  // 5) HQ Manager
  await prisma.user.create({
    data: {
      name: "HQ Manager",
      email: "hq@steakz.com",
      passwordHash,
      role: Role.HQ_MANAGER,
    },
  });

  // 6) Branch Staff
  let staffCount = 0;

  for (const branch of branches) {
    const s = slug(branch.city);

    const staff = [
      {
        name: `${branch.city} Branch Manager`,
        email: `bm.${s}@steakz.com`,
        role: Role.BRANCH_MANAGER,
      },
      {
        name: `${branch.city} Waiter`,
        email: `waiter.${s}@steakz.com`,
        role: Role.WAITER,
      },
      {
        name: `${branch.city} Chef`,
        email: `chef.${s}@steakz.com`,
        role: Role.CHEF,
      },
      {
        name: `${branch.city} Cashier`,
        email: `cashier.${s}@steakz.com`,
        role: Role.CASHIER,
      },
    ];

    for (const member of staff) {
      await prisma.user.create({
        data: {
          ...member,
          passwordHash,
          branchId: branch.branchId,
        },
      });

      staffCount++;
    }
  }

  console.log(`  2 system users + ${staffCount} branch staff created.`);

  console.log("Seed complete.");
  console.log(`  Login password for all accounts: ${DEFAULT_PASSWORD}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
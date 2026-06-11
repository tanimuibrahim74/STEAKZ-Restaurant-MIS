const { Router } = require("express");

const authRoutes = require("./auth.routes");
const publicRoutes = require("./public.routes");
const waiterRoutes = require("./waiter.routes");
const chefRoutes = require("./chef.routes");
const cashierRoutes = require("./cashier.routes");
const bmRoutes = require("./bm.routes");
const hqRoutes = require("./hq.routes");
const adminRoutes = require("./admin.routes");

const router = Router();

// Public
router.use("/", publicRoutes);

// Authentication
router.use("/auth", authRoutes);

// Operational roles
router.use("/waiter", waiterRoutes);
router.use("/chef", chefRoutes);
router.use("/cashier", cashierRoutes);

// Management
router.use("/bm", bmRoutes);
router.use("/hq", hqRoutes);
router.use("/admin", adminRoutes);

module.exports = router;
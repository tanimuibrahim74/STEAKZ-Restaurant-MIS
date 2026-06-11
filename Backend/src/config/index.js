require("dotenv").config();

const config = {
  port: process.env.PORT || 4000,
  nodeEnv: process.env.NODE_ENV || "development",
  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN || "1h",
  },
};

if (!config.jwt.secret) {
  console.warn("[config] JWT_SECRET is not set. Auth will fail until it is.");
}

const ROLES = Object.freeze({
  ADMIN: "ADMIN",
  HQ_MANAGER: "HQ_MANAGER",
  BRANCH_MANAGER: "BRANCH_MANAGER",
  WAITER: "WAITER",
  CHEF: "CHEF",
  CASHIER: "CASHIER",
});

const ORDER_STATUS = Object.freeze({
  PENDING: "PENDING",
  PREPARING: "PREPARING",
  READY: "READY",
  SERVED: "SERVED",
  PAID: "PAID",
});

const BRANCH_SCOPED_ROLES = Object.freeze([
  ROLES.BRANCH_MANAGER,
  ROLES.WAITER,
  ROLES.CHEF,
  ROLES.CASHIER,
]);

module.exports = { config, ROLES, ORDER_STATUS, BRANCH_SCOPED_ROLES };
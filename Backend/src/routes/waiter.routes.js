const { Router } = require("express");
const { authenticate } = require("../middleware/authenticate");
const { authorize, enforceBranchScope } = require("../middleware/rbac");
const { ROLES } = require("../config");
const ctrl = require("../controllers/waiter.controller");

const router = Router();

// All waiter routes: authenticated + WAITER role + branch scope
router.use(authenticate, authorize(ROLES.WAITER), enforceBranchScope);

router.get("/tables", ctrl.listTables);
router.post("/orders", ctrl.createOrder);
router.get("/orders", ctrl.listOrders);
router.get("/orders/:id", ctrl.getOrder);
router.patch("/orders/:id/served", ctrl.markServed);

module.exports = router;
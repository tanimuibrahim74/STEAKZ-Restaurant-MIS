const { Router } = require("express");
const { authenticate } = require("../middleware/authenticate");
const { authorize, enforceBranchScope } = require("../middleware/rbac");
const { ROLES } = require("../config");
const ctrl = require("../controllers/cashier.controller");

const router = Router();

router.use(
  authenticate,
  authorize(ROLES.CASHIER),
  enforceBranchScope
);

router.get("/orders", ctrl.listPayableOrders);
router.get("/orders/:id", ctrl.getOrder);
router.post("/payment", ctrl.processPayment);
router.get("/receipt/:id", ctrl.getReceipt);
router.get("/receipt/:id/pdf", ctrl.downloadReceipt);

module.exports = router;
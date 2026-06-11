const { Router } = require("express");
const { authenticate } = require("../middleware/authenticate");
const { authorize, enforceBranchScope } = require("../middleware/rbac");
const { ROLES } = require("../config");
const ctrl = require("../controllers/bm.controller");

const router = Router();

router.use(
  authenticate,
  authorize(ROLES.BRANCH_MANAGER),
  enforceBranchScope
);

router.get("/dashboard", ctrl.dashboard);
router.get("/orders", ctrl.listOrders);
router.get("/reports", ctrl.reports);

module.exports = router;
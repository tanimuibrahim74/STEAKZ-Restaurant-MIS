const { Router } = require("express");
const { authenticate } = require("../middleware/authenticate");
const {
  authorize,
  enforceBranchScope,
} = require("../middleware/rbac");
const { ROLES } = require("../config");
const ctrl = require("../controllers/bm.controller");

const router = Router();

router.use(
  authenticate,
  authorize(ROLES.BRANCH_MANAGER),
  enforceBranchScope
);

/* Dashboard */
router.get("/dashboard", ctrl.dashboard);

/* Orders */
router.get("/orders", ctrl.listOrders);

/* Reports */
router.get("/reports", ctrl.reports);

/* Menu Management */
router.get("/menu", ctrl.getMenuItems);
router.post("/menu", ctrl.createMenuItem);
router.delete("/menu/:id", ctrl.deleteMenuItem);

module.exports = router;
const { Router } = require("express");
const { authenticate } = require("../middleware/authenticate");
const { authorize, enforceBranchScope } = require("../middleware/rbac");
const { ROLES } = require("../config");
const ctrl = require("../controllers/chef.controller");

const router = Router();

router.use(authenticate, authorize(ROLES.CHEF), enforceBranchScope);

router.get("/orders", ctrl.listOrders);
router.get("/orders/:id", ctrl.getOrder);
router.patch("/orders/:id/preparing", ctrl.markPreparing);
router.patch("/orders/:id/ready", ctrl.markReady);

module.exports = router;
const { Router } = require("express");
const { authenticate } = require("../middleware/authenticate");
const { authorize } = require("../middleware/rbac");
const { ROLES } = require("../config");
const ctrl = require("../controllers/hq.controller");

const router = Router();

router.use(
  authenticate,
  authorize(ROLES.HQ_MANAGER)
);

router.get("/dashboard", ctrl.dashboard);
router.get("/branches", ctrl.compareBranches);
router.get("/reports", ctrl.reports);

module.exports = router;
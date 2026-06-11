const { Router } = require("express");
const { authenticate } = require("../middleware/authenticate");
const { authorize } = require("../middleware/rbac");
const { ROLES } = require("../config");
const ctrl = require("../controllers/admin.controller");

const router = Router();

router.use(
  authenticate,
  authorize(ROLES.ADMIN)
);

/* USERS */

router.get("/users", ctrl.listUsers);
router.post("/users", ctrl.createUser);
router.put("/users/:id", ctrl.updateUser);
router.delete("/users/:id", ctrl.deleteUser);
router.patch("/users/:id/role", ctrl.assignRole);

/* BRANCHES */

router.get("/branches", ctrl.listBranches);
router.post("/branches", ctrl.createBranch);
router.put("/branches/:id", ctrl.updateBranch);
router.delete("/branches/:id", ctrl.deleteBranch);

/* PROMOTIONS */

router.get("/promotions", ctrl.listPromotions);
router.post("/promotions", ctrl.createPromotion);
router.put("/promotions/:id", ctrl.updatePromotion);
router.delete("/promotions/:id", ctrl.deletePromotion);

module.exports = router;
const { Router } = require("express");
const ctrl = require("../controllers/public.controller");

const router = Router();

// No authentication — open area
router.get("/menu", ctrl.listMenu);
router.get("/menu/:id", ctrl.getMenuItem);

router.get("/promotions", ctrl.listPromotions);

router.get("/branches", ctrl.listBranches);

module.exports = router;
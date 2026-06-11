const { Router } = require("express");
const { authenticate } = require("../middleware/authenticate");
const ctrl = require("../controllers/auth.controller");

const router = Router();

router.post("/login", ctrl.login);
router.get("/me", authenticate, ctrl.me);

module.exports = router;
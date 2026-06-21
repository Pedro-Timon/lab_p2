const router = require("express").Router();
const controller = require("../controllers/clothingBrand.controller");
const auth = require("../middlewares/auth.middleware");

router.get("/", auth, controller.getAll);
router.post("/", auth, controller.create);
router.put("/:id", auth, controller.update);
router.delete("/:id", auth, controller.remove);

module.exports = router;
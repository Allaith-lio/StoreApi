const UserController = require("../Controllers/UserController");
const Express = require("express");
const router = Express.Router();

router.route("/", UserController.getAllUser);

router.post("/signup", UserController.creatUser);

module.exports = router;

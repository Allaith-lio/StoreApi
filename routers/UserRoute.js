const UserController = require("../Controllers/UserController");
const Express = require("express");
const router = Express.Router();

router.route("/", UserController.getAllUser);

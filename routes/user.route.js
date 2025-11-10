const router = require("express").Router();
const { getUser, createUser, updateUser, deleteUser } = require("../controller/user.controller");
const {isAuthenticated, isAuthorized} = require("../middlewares/auth.middleware");


router.post("/", createUser);
router.put("/", isAuthenticated, isAuthorized, updateUser);
router.delete("/", isAuthenticated, isAuthorized, deleteUser);
router.get("/:id", isAuthenticated, getUser);

module.exports = router;

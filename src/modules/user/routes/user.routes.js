const express = require("express");
const router = express.Router();

const userController = require("../interface/user.controller");

// POST /users
router.post("/", userController.createUser);

// GET /users/:id
router.get("/:id", userController.getUserById);

module.exports = router;

const express = require("express");
const categoryController = require("./lib/Controller");

const router = express.Router();

router.get('/', categoryController.getCategory);

module.exports = router;

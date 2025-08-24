const express = require("express");
const router = express.Router();
const productRoutes = require("./Product/product.route");
const cateRoutes = require('./Category/category.route')

router.use("/products", productRoutes);
router.use("/categories", cateRoutes);

module.exports = router;

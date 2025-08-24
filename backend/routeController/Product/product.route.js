const express = require("express");
const productController = require("./lib/Controller");
const { validateProduct } = require("./lib/productValidator");
const { validationResult } = require('express-validator');

const router = express.Router();

router.post('/', validateProduct, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  await productController.createProduct(req, res);
});

router.put('/:id', validateProduct, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  await productController.updateProduct(req, res);
});

router.get('/', productController.listProducts);

router.get('/:id', productController.getProductById);

router.delete('/:id', productController.deleteProduct);

module.exports = router;

const { body, validationResult } = require('express-validator');

exports.validateProduct = [
  body('name')
    .notEmpty().withMessage('Name is required')
    .isString().withMessage('Name must be a string'),
  body('description')
    .optional()
    .isString().withMessage('Description must be a string'),
  body('quantity')
    .notEmpty().withMessage('Quantity is required')
    .isInt({ min: 0 }).withMessage('Quantity must be a positive integer'),
  body('categoryIds')
    .optional()
    .isArray().withMessage('Category IDs must be an array')
    .custom(arr => arr.every(Number.isInteger)).withMessage('Each category ID must be an integer'),
];

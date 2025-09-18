const { body } = require('express-validator');

exports.createUserValidation = [
  body('firstName').notEmpty().withMessage('firstName is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('password min 6 chars'),
  body('role').optional().isMongoId().withMessage('role must be a MongoId')
];

exports.bulkDifferentValidation = [
  body('operations').isArray({ min: 1 }).withMessage('operations array required'),
  body('operations.*.userId').isMongoId().withMessage('userId required'),
  body('operations.*.update').isObject().withMessage('update object required')
];

exports.bulkSameValidation = [
  body('filter').optional().isObject(),
  body('update').isObject().withMessage('update object required')
];


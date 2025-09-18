const { body } = require('express-validator');

exports.signupValidation = [
  body('firstName').notEmpty().withMessage('firstName is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('password min 6 chars'),
];

exports.loginValidation = [
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('password is required'),
];

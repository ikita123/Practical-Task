const { body } = require('express-validator');
exports.createRoleValidation = [
  body('roleName').notEmpty().withMessage('roleName is required'),
  body('accessModules').optional().isArray().withMessage('accessModules must be array')
];

exports.updateModulesValidation = [
  body('add').optional().isArray().withMessage('add must be array'),
  body('remove').optional().isArray().withMessage('remove must be array')
];
const express = require('express'); // ✅
const router = express.Router();
const roleCtrl = require('../controllers/role.controller');
const { createRoleValidation, updateModulesValidation } = require('../utils/validations/role.validation');
const { authMiddleware } = require('../middlewares/auth.middleware');

router.post('/', authMiddleware, createRoleValidation, roleCtrl.createRole);
router.get('/', authMiddleware, roleCtrl.listRoles);
router.get('/:id', authMiddleware, roleCtrl.getRole);
router.put('/:id', authMiddleware, roleCtrl.updateRole);
router.delete('/:id', authMiddleware, roleCtrl.deleteRole);
router.patch('/:id/modules', authMiddleware, updateModulesValidation, roleCtrl.updateModules);
router.delete('/:id/modules/:moduleName', authMiddleware, roleCtrl.removeModule);

module.exports = router;
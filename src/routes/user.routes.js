const express = require('express');
const router = express.Router();
const userCtrl = require('../controllers/user.controller');
const { createUserValidation, bulkDifferentValidation, bulkSameValidation } = require('../utils/validations/user.validation');
const { authMiddleware } = require('../middlewares/auth.middleware');

router.post('/', authMiddleware, createUserValidation, userCtrl.createUser);
router.get('/', authMiddleware, userCtrl.listUsers);
router.get('/:id', authMiddleware, userCtrl.getUser);
router.put('/:id', authMiddleware, userCtrl.updateUser);
router.delete('/:id', authMiddleware, userCtrl.deleteUser);

router.patch('/bulk/same', authMiddleware, bulkSameValidation, userCtrl.updateMultipleUsersSameData);
router.post('/bulk/different', authMiddleware, bulkDifferentValidation, userCtrl.updateMultipleUsersDifferentData);

router.get('/:id/check-access', authMiddleware, userCtrl.checkAccess);

module.exports = router;

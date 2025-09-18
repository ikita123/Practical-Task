const express = require('express');
const router = express.Router();
const authCtrl = require('../controllers/auth.controller');
const { signupValidation, loginValidation } = require('../utils/validations/auth.validation');

router.post('/signup', signupValidation, authCtrl.signup);
router.post('/login', loginValidation, authCtrl.login);

module.exports = router;

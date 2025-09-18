const authService = require('../services/auth.service');
const response = require('../utils/response');
const constants = require('../utils/constants');

exports.signup = async (req, res, next) => {
  try {
    const { firstName, lastName, email, password, role } = req.body;
    const result = await authService.signup({ firstName, lastName, email, password, role });

    return response.success(res, result, constants.AUTH_SIGNUP_SUCCESS, 201);
  } catch (err) {
    if (err.code === 11000) {
      return response.error(res, constants.AUTH_SIGNUP_EMAIL_EXISTS, 400);
    }
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const result = await authService.login(email, password);

    return response.success(res, result, constants.AUTH_LOGIN_SUCCESS, 200);
  } catch (err) {
    return response.error(res, err.message || constants.AUTH_INVALID_CREDENTIALS, 400);
  }
};

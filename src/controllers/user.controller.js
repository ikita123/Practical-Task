const userService = require('../services/user.service');
const response = require('../utils/response');
const { USER } = require('../utils/constants');

exports.createUser = async (req, res) => {
  try {
    const user = await userService.createUser(req.body);
    return response.success(
      res,
      { id: user._id, firstName: user.firstName, email: user.email },
      USER.CREATE_SUCCESS,
      201
    );
  } catch (err) {
    if (err.code === 11000) return response.error(res, USER.UNIQUE_EMAIL, 400);
    return response.error(res, err.message);
  }
};

exports.listUsers = async (req, res) => {
  const { search, page = 1, limit = 50 } = req.query;
  try {
    const users = await userService.getUsers(search, parseInt(page), parseInt(limit));
    return response.success(res, users);
  } catch (err) {
    return response.error(res, err.message);
  }
};

exports.getUser = async (req, res) => {
  const { id } = req.params;
  try {
    const user = await userService.getUserById(id);
    if (!user) return response.error(res, USER.NOT_FOUND, 404);
    return response.success(res, user);
  } catch (err) {
    return response.error(res, err.message);
  }
};

exports.updateUser = async (req, res) => {
  const { id } = req.params;
  try {
    const user = await userService.updateUser(id, req.body);
    if (!user) return response.error(res, USER.NOT_FOUND, 404);
    return response.success(res, user, USER.UPDATE_SUCCESS);
  } catch (err) {
    return response.error(res, err.message);
  }
};

exports.deleteUser = async (req, res) => {
  const { id } = req.params;
  try {
    const user = await userService.deleteUser(id);
    if (!user) return response.error(res, USER.NOT_FOUND, 404);
    return response.success(res, null, USER.DELETE_SUCCESS);
  } catch (err) {
    return response.error(res, err.message);
  }
};

exports.updateMultipleUsersSameData = async (req, res) => {
  const { filter = {}, update } = req.body;

  if (!update || Object.keys(update).length === 0) {
    return response.error(res, "Update data is required", 400);
  }

  try {
    const result = await userService.updateMultipleUsersSameData(filter, update);
    return response.success(res, result, USER.BULK_UPDATE_SAME);
  } catch (err) {
    return response.error(res, err.message);
  }
};

exports.updateMultipleUsersDifferentData = async (req, res) => {
  const { operations } = req.body;

  if (!operations || !Array.isArray(operations) || operations.length === 0) {
    return response.error(res, "Operations array is required", 400);
  }

  try {
    const result = await userService.updateMultipleUsersDifferentData(operations);
    return response.success(res, result, USER.BULK_UPDATE_DIFFERENT);
  } catch (err) {
    return response.error(res, err.message);
  }
};


exports.checkAccess = async (req, res) => {
  const { id } = req.params;
  const { module: moduleName } = req.query;

  if (!moduleName) return response.error(res, USER.MODULE_REQUIRED, 400);

  try {
    const hasAccess = await userService.checkUserModuleAccess(id, moduleName);
    return response.success(res, { hasAccess }, USER.ACCESS_CHECKED);
  } catch (err) {
    return response.error(res, err.message);
  }
};

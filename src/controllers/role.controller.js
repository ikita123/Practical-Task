const roleService = require('../services/role.service');
const response = require('../utils/response');
const { ROLE } = require('../utils/constants');

// Create role
exports.createRole = async (req, res) => {
  try {
    const role = await roleService.createRole(req.body);
    return response.success(res, role, ROLE.CREATE_SUCCESS, 201);
  } catch (err) {
    return response.error(res, err.message);
  }
};

// List roles with search + pagination
exports.listRoles = async (req, res) => {
  const { search, page = 1, limit = 50 } = req.query;
  try {
    const roles = await roleService.listRoles(search, parseInt(page), parseInt(limit));
    return response.success(res, roles);
  } catch (err) {
    return response.error(res, err.message);
  }
};

// Get role by ID
exports.getRole = async (req, res) => {
  const { id } = req.params;
  try {
    const role = await roleService.getRoleById(id);
    if (!role) return response.error(res, ROLE.NOT_FOUND, 404);
    return response.success(res, role);
  } catch (err) {
    return response.error(res, err.message);
  }
};

// Update role
exports.updateRole = async (req, res) => {
  const { id } = req.params;
  try {
    const role = await roleService.updateRole(id, req.body);
    if (!role) return response.error(res, ROLE.NOT_FOUND, 404);
    return response.success(res, role, ROLE.UPDATE_SUCCESS);
  } catch (err) {
    return response.error(res, err.message);
  }
};

// Delete role
exports.deleteRole = async (req, res) => {
  const { id } = req.params;
  try {
    const role = await roleService.deleteRole(id);
    if (!role) return response.error(res, ROLE.NOT_FOUND, 404);
    return response.success(res, null, ROLE.DELETE_SUCCESS);
  } catch (err) {
    return response.error(res, err.message);
  }
};

// Update access modules
exports.updateModules = async (req, res) => {
  const { id } = req.params;
  const { modules } = req.body;
  try {
    const role = await roleService.updateModules(id, modules);
    return response.success(res, role, ROLE.MODULES_UPDATED);
  } catch (err) {
    return response.error(res, err.message);
  }
};

// Remove a module
exports.removeModule = async (req, res) => {
  const { id, moduleName } = req.params;
  try {
    const role = await roleService.removeModule(id, moduleName);
    return response.success(res, role, ROLE.MODULES_UPDATED);
  } catch (err) {
    return response.error(res, err.message);
  }
};

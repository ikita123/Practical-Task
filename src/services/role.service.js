const Role = require('../models/role.model');

exports.createRole = async (data) => {
  const role = new Role(data);
  return role.save();
};

exports.listRoles = async (search, page = 1, limit = 50) => {
  const query = {};
  if (search) {
    const re = new RegExp(search, 'i');
    query.roleName = { $regex: re };
  }
  return Role.find(query)
  .skip((page - 1) * limit)
  .limit(limit)
  .sort({ createdAt: -1 });
};

exports.getRoleById = (id) => Role.findById(id);

exports.updateRole = (id, update) => Role.findByIdAndUpdate(id, update, { new: true });

exports.deleteRole = (id) => Role.findByIdAndDelete(id);

exports.updateModules = (id, modules = []) => {
  return Role.findByIdAndUpdate(id, { $addToSet: { accessModules: { $each: modules } } }, { new: true });
};

exports.removeModule = (id, moduleName) => {
  return Role.findByIdAndUpdate(id, { $pull: { accessModules: moduleName } }, { new: true });
};

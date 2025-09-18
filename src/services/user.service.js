const User = require('../models/user.model');
const { USER } = require('../utils/constants');

exports.createUser = async (data) => {
  const user = new User(data);
  return user.save();
};

exports.getUsers = async (search, page = 1, limit = 50) => {
  const query = {};
  if (search) {
    const re = new RegExp(search, 'i');
    query.$or = [
      { firstName: { $regex: re } },
      { lastName: { $regex: re } },
      { email: { $regex: re } }
    ];
  }
  return User.find(query)
    .select('-password')
    .populate('role', 'roleName accessModules')
    .skip((page - 1) * limit)
    .limit(limit);
};

exports.getUserById = (id) => User.findById(id).select('-password').populate('role', 'roleName accessModules');

exports.updateUser = (id, update) => User.findByIdAndUpdate(id, update, { new: true }).select('-password');

exports.deleteUser = (id) => User.findByIdAndDelete(id);

exports.updateMultipleUsersSameData = async (filter = {}, update = {}) => {
  if (!update || Object.keys(update).length === 0) {
    throw new Error("No update data provided");
  }

  const result = await User.updateMany(filter, { $set: update });
  return {
    matchedCount: result.matchedCount,
    modifiedCount: result.modifiedCount,
    acknowledged: result.acknowledged
  };
};


exports.updateMultipleUsersDifferentData = async (operations = []) => {
  if (!Array.isArray(operations) || operations.length === 0) {
    throw new Error("No operations provided");
  }

  const ops = operations.map((op) => ({
    updateOne: {
      filter: { _id: op.userId },
      update: { $set: op.update }
    }
  }));

  const result = await User.bulkWrite(ops);
  return {
    matchedCount: result.matchedCount,
    modifiedCount: result.modifiedCount,
    acknowledged: result.ok === 1
  };
};
exports.checkUserModuleAccess = async (userId, moduleName) => {
  const user = await User.findById(userId).populate('role', 'accessModules');
  if (!user) throw new Error(USER.NOT_FOUND);
  const access = (user.role && user.role.accessModules) || [];
  return access.includes(moduleName); // just boolean
};

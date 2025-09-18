const User = require("../models/user.model");
const jwt = require("jsonwebtoken");
const { AUTH } = require("../utils/constants");

exports.signup = async (data) => {
  const user = new User(data);
  await user.save();

  return {
    user: { id: user._id, firstName: user.firstName, email: user.email },
   
  };
};

exports.login = async (email, password) => {
  const user = await User.findOne({ email }).select("+password").populate("role", "roleName accessModules");
  if (!user) throw new Error(AUTH.INVALID_CREDENTIALS);

  const isMatch = await user.comparePassword(password);
  if (!isMatch) throw new Error(AUTH.INVALID_CREDENTIALS);

  const payload = { id: user._id, role: user.role?._id };
  const token = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });

  return {
    user: {
      id: user._id,
      firstName: user.firstName,
      email: user.email,
      role: user.role,
    },
    token,
  };
};


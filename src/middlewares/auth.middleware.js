const jwt = require("jsonwebtoken");
const User = require("../models/user.model");
const { MIDDLEWARE } = require("../utils/constants");

exports.authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer "))
      return res
        .status(401)
        .json({ success: false, message: MIDDLEWARE.NOT_AUTHORIZED });

    const token = authHeader.split(" ")[1];
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(payload.id).select("-password");
    if (!user)
      return res
        .status(401)
        .json({ success: false, message: MIDDLEWARE.INVALID_USER });

    req.user = user;
    next();
  } catch (err) {
    console.error(err);
    return res
      .status(401)
      .json({ success: false, message: MIDDLEWARE.TOKEN_ERROR });
  }
};

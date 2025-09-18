const { ERROR } = require("../utils/constants");

const handleError = (err, req, res, next) => {

  const statusCode = err.statusCode || 500;
  const message = err.message || ERROR.INTERNAL_SERVER_ERROR;

  res.status(statusCode).json({
    success: false,
    message,
    errors: err.errors || null,
  });
};

module.exports = handleError;

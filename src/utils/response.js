  
exports.success = (res, data = null, message = 'Success', code = 200, meta = null) => {
  const response = { success: true, message };
  if (data !== null) response.data = data;
  if (meta) response.meta = meta;
  return res.status(code).json(response);
};

exports.error = (res, message = 'Error', code = 500, error = null, errorCode = null) => {
  const response = { success: false, message };
  if (error) response.error = error;
  if (errorCode) response.errorCode = errorCode; 
  return res.status(code).json(response);
};
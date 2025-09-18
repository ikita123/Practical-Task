module.exports = {
  AUTH: {
    SIGNUP_SUCCESS: "User created",
    EMAIL_EXISTS: "Email already exists",
    LOGIN_SUCCESS: "Login success",
     INVALID_CREDENTIALS: "Invalid credentials",
  },

  ROLE: {
    CREATE_SUCCESS: "Role created",
    UNIQUE_ROLE: "roleName must be unique",
    NOT_FOUND: "Role not found",
    UPDATE_SUCCESS: "Role updated",
    DELETE_SUCCESS: "Role deleted",
    MODULE_UPDATE_SUCCESS: "Modules updated",
  },

    USER: {
    CREATE_SUCCESS: "User created",
    UNIQUE_EMAIL: "Email must be unique",
    NOT_FOUND: "User not found",  
    UPDATE_SUCCESS: "User updated",
    DELETE_SUCCESS: "User deleted",
    BULK_UPDATE_SAME: "Bulk update executed",
    BULK_UPDATE_DIFFERENT: "Bulk different updates executed",
    ACCESS_CHECKED: "Access checked",
    MODULE_REQUIRED: "module query param required",
    },
   MIDDLEWARE: {
    NOT_AUTHORIZED: "Not authorized",
    INVALID_USER: "Invalid token user",
    TOKEN_ERROR: "Token error",
  },

    ERROR: {
    INTERNAL_SERVER_ERROR: "Internal Server Error",
    VALIDATION_FAILED: "Validation failed",
    UNAUTHORIZED: "Unauthorized",
    FORBIDDEN: "Forbidden",
    BAD_REQUEST: "Bad request",
    NOT_FOUND: "Resource not found",
  },
   DB: {
    CONNECTED: "MongoDB connected",
    ERROR: "MongoDB connect error",
    DISCONNECTED: "MongoDB disconnected",
  },
};

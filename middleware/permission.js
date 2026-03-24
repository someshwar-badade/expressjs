const { User, Role, Permission } = require('../models');

module.exports = (permissionName) => {
  return (req, res, next) => {
    if (!req.user.permissions || !req.user.permissions.includes(permissionName)) {
      return res.status(403).json({ message: "Permission denied" });
    }
    next();
  };
};
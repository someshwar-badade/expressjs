// middlewares/roleMiddleware.js
module.exports = (allowedRoles = []) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    // Extract role names from user object
    const userRoles = req.user.roles.map(r => r.name);

    // Check if user has any of the allowed roles
    const hasAccess = userRoles.some(role => allowedRoles.includes(role));

    if (!hasAccess) {
      return res.status(403).json({ message: "Forbidden: insufficient role" });
    }

    next();
  };
};
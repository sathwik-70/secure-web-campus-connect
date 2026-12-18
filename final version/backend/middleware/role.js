export function requiredrole(role) {
  return function (req, res, next) {
    if (!req.user || req.user.role !== role) {
      return res
        .status(403)
        .json({ status: false, message: `Access denied, requires ${role} role` });
    }
    next();
  };
}

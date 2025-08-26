// Simple mock auth via headers to keep the homework focused on MERN features.
// In real apps use JWT/OAuth etc.
export function mockAuth(req, res, next) {
  req.userId = req.header("x-user-id") || null;
  req.isAdmin = req.header("x-admin") === "true";
  next();
}

export function requireUser(req, res, next) {
  if (!req.userId) return res.status(401).json({ message: "Missing x-user-id header" });
  next();
}

export function requireAdmin(req, res, next) {
  if (!req.isAdmin) return res.status(403).json({ message: "Admin only" });
  next();
}

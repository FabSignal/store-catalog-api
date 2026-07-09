import "dotenv/config";
import jwt from "jsonwebtoken";

export function authentication(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      message: "Unauthorized: token was not provided",
    });
  }

  const [scheme, token, ...extraParts] = authHeader.trim().split(/\s+/);

  if (scheme !== "Bearer" || !token || extraParts.length > 0) {
    return res.status(401).json({
      message: "Unauthorized: invalid authorization format",
    });
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET_KEY);
    next();
  } catch (error) {
    res.status(403).json({
      message: "Forbidden: token is invalid or expired",
    });
  }
}

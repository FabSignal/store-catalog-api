import "dotenv/config";
import jwt from "jsonwebtoken";

const secretKey = process.env.JWT_SECRET_KEY;

export function generateToken(userData) {
  const payload = {
    id: userData.id,
    email: userData.email,
  };

  return jwt.sign(payload, secretKey, {
    expiresIn: "1h",
  });
}

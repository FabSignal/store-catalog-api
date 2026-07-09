import "dotenv/config";
import { generateToken } from "../utils/token-generator.js";

const defaultUser = {
  id: 1,
  email: process.env.AUTH_EMAIL,
  password: process.env.AUTH_PASSWORD,
};

export function login(email, password) {
  const credentialsAreValid =
    email === defaultUser.email && password === defaultUser.password;

  if (!credentialsAreValid) {
    return null;
  }

  const user = {
    id: defaultUser.id,
    email: defaultUser.email,
  };

  return generateToken(user);
}

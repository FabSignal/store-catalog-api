import * as authService from "../services/auth.service.js";

export async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "email and password are required",
      });
    }

    const token = authService.login(email, password);

    if (!token) {
      return res.status(401).json({
        message: "Unauthorized: invalid credentials",
      });
    }

    res.status(200).json({
      token,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error while logging in",
    });
  }
}

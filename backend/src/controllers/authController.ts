import { Request, Response } from "express";
import { loginUser } from "../services/authService";

export const login = async (req: Request, res: Response) => {
  try {
    const { email, role, name } = req.body;
    const result = await loginUser({ email, role, name });
    if (result.error) {
      return res.status(400).json({ error: result.error });
    }

    return res.status(200).json(result.data);
  } catch (err) {
    console.error("Login error", err);
    return res.status(500).json({ error: "Server error" });
  }
};

import jwt from "jsonwebtoken";
import { upsertUserByEmail } from "../repositories/userRepository";

const makeNameFromEmail = (email: string) => {
  const [namePart] = email.split("@");
  return namePart || "User";
};

export const loginUser = async (input: {
  email?: string;
  role?: string;
  name?: string;
}) => {
  if (!input.email || !input.role) {
    return { error: "Email and role are required" } as const;
  }

  const name = input.name || makeNameFromEmail(input.email);
  const user = await upsertUserByEmail(input.email, input.role, name);

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    return { error: "JWT secret not configured" } as const;
  }

  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    secret,
    { expiresIn: "8h" }
  );

  return {
    data: {
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    }
  } as const;
};

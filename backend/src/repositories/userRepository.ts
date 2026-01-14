import prisma from "../db";
import { UserRole } from "@prisma/client";

export const upsertUserByEmail = async (email: string, role: string, name: string) => {
  return prisma.user.upsert({
    where: { email },
    update: { role: role as UserRole, name },
    create: { email, role: role as UserRole, name }
  });
};

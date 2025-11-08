import bcrypt from "bcrypt";
import { prisma } from "../prisma/client";
import { signToken } from "../utils/jwt";

export async function registerUser({
  name,
  email,
  password,
  role,
}: {
  name: string;
  email: string;
  password: string;
  role?: string;
}) {
  if (!email.match(/@/) || password.length < 6) {
    throw new Error("Invalid email or password");
  }

  const hashed = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashed,
      role: role || "user",
    },
  });
  return user;
}

export async function loginUser({
  email,
  password,
}: {
  email: string;
  password: string;
}) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    throw new Error("User not found");
  }
  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) {
    throw new Error("Invalid password");
  }
  const token = signToken({ id: user.id, role: user.role });
  return { ...user, token };
}

export async function registerSupplier({
  username,
  password,
  role,
  stocks,
}: {
  username: string;
  password: string;
  role: string;
  stocks?: number;
}) {
  const existingSupplier = await prisma.supplier.findUnique({
    where: { username },
  });

  if (existingSupplier) {
    throw new Error("Username already exits!");
  }

  if (password.length < 6) {
    throw new Error("Invalid password");
  }

  const hashed = await bcrypt.hash(password, 10);
  const supplier = await prisma.supplier.create({
    data: {
      username,
      password: hashed,
      role: role,
      stocks: stocks || 0,
    },
  });
  return supplier;
}

export async function loginSupplier({
  username,
  password,
}: {
  username: string;
  password: string;
}) {
  const supplier = await prisma.supplier.findUnique({ where: { username } });
  if (!supplier) {
    throw new Error("Username not found");
  }
  const isValid = await bcrypt.compare(password, supplier.password);
  if (!isValid) {
    throw new Error("Invalid password");
  }
  const token = signToken({ id: supplier.id, role: supplier.role });
  return { ...supplier, token };
}

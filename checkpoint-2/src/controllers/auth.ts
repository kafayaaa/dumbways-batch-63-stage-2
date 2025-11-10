import { Request, Response } from "express";
import bcrypt from "bcrypt";
import crypto from "crypto";
import { prisma } from "../prisma/client";
import { registerUser, loginUser, loginSupplier } from "../services/auth";
import {
  loginSchema,
  registerSchema,
  loginSupplierSchema,
} from "../validation/auth";

export async function handleRegister(req: Request, res: Response) {
  try {
    const { error } = registerSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.message });
    }

    if (!req.file) {
      return res.status(400).json({ message: "Profile image is required" });
    }

    const { name, email, password, role } = req.body;
    const profile = req.file.filename;

    const user = await registerUser({ name, email, password, role, profile });
    return res
      .status(201)
      .json({ message: "User registered successfully", user });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
}

export async function handleLogin(req: Request, res: Response) {
  try {
    const { error } = loginSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.message });
    }
    const { email, password } = req.body;
    const user = await loginUser({ email, password });
    return res
      .status(200)
      .json({ message: "User logged in successfully", user });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
}

export async function handleRequestPasswordReset(req: Request, res: Response) {
  const { email } = req.body;

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return res.status(404).json({ message: "User not found" });

  const resetToken = crypto.randomBytes(32).toString("hex");

  const hashedToken = await bcrypt.hash(resetToken, 10);

  await prisma.passwordResetToken.create({
    data: {
      userId: user.id,
      token: hashedToken,
      expiresAt: new Date(Date.now() + 15 * 60 * 1000),
    },
  });

  res.status(200).json({
    message: "Reset token created",
    token: resetToken,
  });
}

export async function handlePasswordReset(req: Request, res: Response) {
  const { token, newPassword } = req.body;

  const tokens = await prisma.passwordResetToken.findMany({
    where: { expiresAt: { gt: new Date() } },
    include: { user: true },
  });

  let matchedToken = null;
  for (const t of tokens) {
    const isMatch = await bcrypt.compare(token, t.token);
    if (isMatch) {
      matchedToken = t;
      break;
    }
  }

  if (!matchedToken) {
    return res.status(400).json({ message: "Invalid or expired token" });
  }

  const hashedPassword = await bcrypt.hash(newPassword, 10);

  await prisma.user.update({
    where: { id: matchedToken.userId },
    data: { password: hashedPassword },
  });

  await prisma.passwordResetToken.delete({ where: { id: matchedToken.id } });

  res.status(200).json({ message: "Password successfully reset" });
}

export async function handleSupplierLogin(req: Request, res: Response) {
  try {
    const { error } = loginSupplierSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.message });
    }
    const { username, password } = req.body;
    const supplier = await loginSupplier({ username, password });
    return res
      .status(200)
      .json({ message: "Supplier logged in successfully", supplier });
  } catch (error: any) {
    if (error.message.includes("Username not found")) {
      return res.status(400).json({ message: error.message });
    }
    return res.status(500).json({ message: "Internal server error" });
  }
}

// export const handleProfile = (req: Request, res: Response) => {
//   if (!req.session.user) {
//     return res.status(401).json({ message: "Not logged in" });
//   }
//   res.status(200).json({ user: req.session.user });
// };

export const handleLogout = (req: Request, res: Response) => {
  req.session.destroy((err) => {
    if (err) return res.status(500).json({ message: "Logout failed" });
    res.clearCookie("connect.sid");
    res.status(200).json({ message: "Logout successful" });
  });
};

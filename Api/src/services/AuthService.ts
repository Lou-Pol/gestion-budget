import * as UserModel from "../models/UserModel";
import { User } from "../models/UserModel";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "dev_secret";

export async function signup(email: string, password: string) {
  const existing = await UserModel.findByEmail(email);
  if (existing) {
    throw { status: 400, message: "Email déjà utilisé" };
  }

  const hashed = await bcrypt.hash(password, 10);

  const user: User = { email, password: hashed };
  await UserModel.insert(user);
}

export async function login(email: string, password: string) {
  const user = await UserModel.findByEmail(email);
  if (!user) {
    throw { status: 401, message: "Identifiants invalides" };
  }

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) {
    throw { status: 401, message: "Identifiants invalides" };
  }

  const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, {
    expiresIn: "1h"
  });

  return { token };
}

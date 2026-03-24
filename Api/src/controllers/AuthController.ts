import { Request, Response, NextFunction } from "express";
import * as AuthService from "../services/AuthService";

export async function signup(req: Request, res: Response, next: NextFunction) {
  try {
    const { email, password } = req.body;
    await AuthService.signup(email, password);
    res.status(201).json({ message: "Utilisateur créé" });
  } catch (err) {
    next(err);
  }
}

export async function login(req: Request, res: Response, next: NextFunction) {
  try {
    const { email, password } = req.body;
    const result = await AuthService.login(email, password);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

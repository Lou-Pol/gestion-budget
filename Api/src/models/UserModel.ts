import { db } from "../db";

export interface User {
  id?: number;
  email: string;
  password: string;
}

export function findByEmail(email: string): Promise<User | undefined> {
  return new Promise((resolve, reject) => {
    db.get<User>(
      "SELECT * FROM Users WHERE email = ?",
      [email],
      (err: Error | null, row: User | undefined) => {
        if (err) reject(err);
        else resolve(row);
      }
    );
  });
}

export function insert(user: User): Promise<void> {
  return new Promise((resolve, reject) => {
    db.run(
      "INSERT INTO Users (email, password) VALUES (?, ?)",
      [user.email, user.password],
      (err: Error | null) => {
        if (err) reject(err);
        else resolve();
      }
    );
  });
}

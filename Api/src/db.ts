import sqlite3 from "sqlite3";
import path from "path";

sqlite3.verbose();

const dbPath = path.join(__dirname, "..", "database.db");

export const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("Erreur de connexion SQLite :", err.message);
  } else {
    console.log("Connexion SQLite OK");

    // db.run("DROP TABLE Expenses");

    db.run(`
      CREATE TABLE IF NOT EXISTS Expenses (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        libelle TEXT NOT NULL,
        description TEXT,
        montant REAL NOT NULL,
        dateDepense TEXT NOT NULL,
        categorie TEXT NOT NULL
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS Users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT NOT NULL UNIQUE,
        password TEXT NOT NULL
      )
    `);
  }
});
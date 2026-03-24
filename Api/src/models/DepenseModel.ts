import { db } from "../db";

export interface Expense {
  id?: number;
  libelle: string;
  description: string;
  montant: number;
  dateDepense: string;
  categorie: string;
}

export function getAll(): Promise<Expense[]> {
  return new Promise((resolve, reject) => {
    db.all<Expense>(
      `SELECT * FROM Expenses ORDER BY dateDepense DESC`,
      [],
      (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      }
    );
  });
}

export function getById(id: number): Promise<Expense | undefined> {
  return new Promise((resolve, reject) => {
    db.get<Expense>(
      "SELECT * FROM Expenses WHERE id = ?",
      [id],
      (err, row) => {
        if (err) reject(err);
        else resolve(row);
      }
    );
  });
}

export function insert(expense: Expense): Promise<Expense> {
  return new Promise((resolve, reject) => {
    db.run(
      `INSERT INTO Expenses (libelle, description, montant, dateDepense, categorie)
       VALUES (?, ?, ?, ?, ?)`,
      [
        expense.libelle,
        expense.description,
        expense.montant,
        expense.dateDepense,
        expense.categorie
      ],
      function (err) {
        if (err) reject(err);
        else {
          resolve({
            id: this.lastID,
            ...expense
          });
        }
      }
    );
  });
}

export function update(id: number, expense: Expense): Promise<Expense | undefined> {
  return new Promise((resolve, reject) => {
    db.run(
      `UPDATE Expenses
       SET libelle = ?, description = ?, montant = ?, dateDepense = ?, categorie = ?
       WHERE id = ?`,
      [
        expense.libelle,
        expense.description,
        expense.montant,
        expense.dateDepense,
        expense.categorie,
        id
      ],
      function (err) {
        if (err) reject(err);

        // Si aucune ligne modifiée → dépense introuvable
        if (this.changes === 0) {
          resolve(undefined);
          return;
        }

        // Récupérer la dépense mise à jour
        db.get<Expense>(
          "SELECT * FROM Expenses WHERE id = ?",
          [id],
          (err, row) => {
            if (err) reject(err);
            else resolve(row);
          }
        );
      }
    );
  });
}


export function remove(id: number): Promise<boolean> {
  return new Promise((resolve, reject) => {
    db.run(
      "DELETE FROM Expenses WHERE id = ?",
      [id],
      function (err) {
        if (err) reject(err);
        else resolve(this.changes > 0); // ← IMPORTANT
      }
    );
  });
}

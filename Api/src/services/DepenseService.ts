import * as ExpenseModel from "../models/DepenseModel";
import { Expense } from "../models/DepenseModel";

export async function listExpenses() {
  return await ExpenseModel.getAll();
}

export async function expenseById(id: number) {
  return await ExpenseModel.getById(id);
}

export async function addExpense(data: any) {
  if (data.montant <= 0) {
    throw { status: 400, message: "Le montant doit être supérieur à 0" };
  }

  const expenseToInsert: Expense = {
    libelle: data.libelle,
    description: data.description ?? "",
    montant: data.montant,
    dateDepense: data.dateDepense ?? new Date().toISOString(),
    categorie: data.categorie ?? "autre"
  };

  return await ExpenseModel.insert(expenseToInsert);
}

export async function updateExpense(id: number, data: Expense) {
  if (data.montant <= 0) {
    throw { status: 400, message: "Le montant doit être supérieur à 0" };
  }

  const updated = await ExpenseModel.update(id, data);

  if (!updated) {
    throw { status: 404, message: "Dépense non trouvée" };
  }

  return updated; 
}



export async function deleteExpense(id: number) {
  const deleted = await ExpenseModel.remove(id);

  if (!deleted) {
    throw { status: 404, message: "Dépense introuvable" };
  }

  return true;
}


export async function duplicateExpense(id: number) {
  const original = await ExpenseModel.getById(id);
  if (!original) throw { status: 404, message: "Dépense introuvable" };

  const duplicated: Expense = {
    libelle: original.libelle + " (copie)",
    description: (original.description || "") + " (copie)",
    montant: original.montant,
    dateDepense: new Date().toISOString(),
    categorie: original.categorie
  };

  return await ExpenseModel.insert(duplicated);
}
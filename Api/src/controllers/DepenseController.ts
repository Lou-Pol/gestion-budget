import { Request, Response, NextFunction } from "express";
import * as ExpenseService from "../services/DepenseService";

export async function getExpenses(req: Request, res: Response, next: NextFunction) {
  try {
    const expenses = await ExpenseService.listExpenses();
    res.status(200).json(expenses);
  } catch (err) {
    next(err);
  }
}

export async function expenseById(req: Request, res: Response, next: NextFunction) {
  try {
    const expense = await ExpenseService.expenseById(Number(req.params.id));

    if (!expense) {
      return res.status(404).json({ message: "Dépense introuvable" });
    }

    res.status(200).json(expense);
  } catch (err) {
    next(err);
  }
}

export async function addExpense(req: Request, res: Response, next: NextFunction) {
  try {
    const { montant } = req.body;

    // RÈGLE MÉTIER
    if (montant <= 0) {
      return res.status(400).json({ message: "Le montant doit être supérieur à 0" });
    }

    const created = await ExpenseService.addExpense(req.body);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
}

export async function updateExpense(req: Request, res: Response, next: NextFunction) {
  try {
    const { montant } = req.body;

    // RÈGLE MÉTIER
    if (montant !== undefined && montant <= 0) {
      return res.status(400).json({ message: "Le montant doit être supérieur à 0" });
    }

    const updated = await ExpenseService.updateExpense(Number(req.params.id), req.body);


    if (updated === undefined) {
      return res.status(404).json({ message: "Dépense introuvable" });
    }


    res.status(200).json(updated);
  } catch (err) {
    next(err);
  }
}

export async function deleteExpense(req: Request, res: Response, next: NextFunction) {
  try {
    const deleted = await ExpenseService.deleteExpense(Number(req.params.id));

    if (!deleted) {
      return res.status(404).json({ message: "Dépense introuvable" });
    }

    return res.status(200).json({ message: "Supprimé" });
  } catch (err) {
    next(err);
  }
}


export async function duplicateExpense(req: Request, res: Response) {
  try {
    const duplicated = await ExpenseService.duplicateExpense(Number(req.params.id));
    return res.status(200).json(duplicated);
  } catch (err: any) {
    return res.status(err.status || 500).json({ message: err.message });
  }
}


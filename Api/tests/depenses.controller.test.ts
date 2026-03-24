import { describe, it, expect, vi } from "vitest";
import type { Request, Response, NextFunction } from "express";

import {
    addExpense,
    expenseById,
    updateExpense,
    deleteExpense,
    duplicateExpense
} from "../src/controllers/DepenseController";

import * as ExpenseService from "../src/services/DepenseService";

// Mock du service
vi.mock("../src/services/DepenseService");

describe("Tests unitaires DepenseController", () => {

    it("addExpense retourne 400 si montant <= 0", async () => {
        const req = {
            body: {
                libelle: "Test",
                montant: 0,
                categorie: "autre",
                description: "test",
                dateDepense: "2026-03-22",
            }
        } as Request;

        const res = {
            status: vi.fn().mockReturnThis(),
            json: vi.fn()
        } as unknown as Response;

        await addExpense(req, res, () => { });

        expect(res.status).toHaveBeenCalledWith(400);
    });

    it("expenseById retourne 404 si la dépense n'existe pas", async () => {
        vi.mocked(ExpenseService.expenseById).mockResolvedValue(undefined);

        const req = { params: { id: "999" } } as unknown as Request;
        const res = {
            status: vi.fn().mockReturnThis(),
            json: vi.fn()
        } as unknown as Response;

        await expenseById(req, res, () => { });

        expect(res.status).toHaveBeenCalledWith(404);
    });

    it("expenseById retourne 200 si la dépense existe", async () => {
        vi.mocked(ExpenseService.expenseById).mockResolvedValue({
            id: 1,
            libelle: "Test",
            description: "test",
            montant: 10,
            dateDepense: "2026-03-22",
            categorie: "autre"
        });


        const req = { params: { id: "1" } } as unknown as Request;
        const res = {
            status: vi.fn().mockReturnThis(),
            json: vi.fn()
        } as unknown as Response;

        await expenseById(req, res, () => { });

        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith(
            expect.objectContaining({
                id: 1,
                libelle: "Test"
            })
        );

    });

    it("updateExpense retourne 400 si montant <= 0", async () => {
        const req = {
            params: { id: "1" },
            body: { montant: -5 }
        } as unknown as Request;

        const res = {
            status: vi.fn().mockReturnThis(),
            json: vi.fn()
        } as unknown as Response;

        await updateExpense(req, res, () => { });

        expect(res.status).toHaveBeenCalledWith(400);
    });

    it("deleteExpense retourne 404 si la dépense n'existe pas", async () => {
        vi.mocked(ExpenseService.deleteExpense).mockResolvedValue(false);

        const req = { params: { id: "1" } } as unknown as Request;
        const res = {
            status: vi.fn().mockReturnThis(),
            json: vi.fn()
        } as unknown as Response;

        await deleteExpense(req, res, () => { });

        expect(res.status).toHaveBeenCalledWith(404);
    });


    it("duplicateExpense retourne 404 si la dépense n'existe pas", async () => {
        vi.mocked(ExpenseService.duplicateExpense).mockRejectedValue({
    status: 404,
    message: "Dépense introuvable"
});


        const req = { params: { id: "1" } } as unknown as Request;
        const res = {
            status: vi.fn().mockReturnThis(),
            json: vi.fn()
        } as unknown as Response;

        await duplicateExpense(req, res);

        expect(res.status).toHaveBeenCalledWith(404);
    });
});

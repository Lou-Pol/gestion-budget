import { Router } from "express";
import {
  getExpenses,
  expenseById,
  addExpense,
  updateExpense,
  deleteExpense,
  duplicateExpense
} from "../controllers/DepenseController";
import { authenticate } from "../middlewares/AuthMiddleware";

const router = Router();



/**
 * @swagger
 * /depenses:
 *   get:
 *     summary: Récupère la liste de toutes les dépenses
 *     tags:
 *       - Dépenses 
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Liste des dépenses récupérée avec succès
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 */
router.get("/", authenticate, getExpenses);

/**
 * @swagger
 * /depenses:
 *   get:
 *     summary: Récupère la liste de toutes les dépenses
 *     tags:
 *       - Dépenses 
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Liste des dépenses récupérée avec succès
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 */
router.get("/:id", authenticate, expenseById);

/**
 * @swagger
 * /depenses:
 *   post:
 *     summary: Ajoute une nouvelle dépense
 *     tags:
 *       - Dépenses
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - montant
 *               - dateDepense
 *             properties:
 *               montant:
 *                 type: number
 *                 example: 15.99
 *               description:
 *                 type: string
 *                 example: "Café avec une amie"
 *               dateDepense:
 *                 type: string
 *                 format: date
 *                 example: "2024-02-20"
 *     responses:
 *       201:
 *         description: Dépense ajoutée avec succès
 *       400:
 *         description: Règle métier non respectée (montant <= 0)
 */
router.post("/", authenticate, addExpense);

/**
 * @swagger
 * /depenses/{id}:
 *   put:
 *     summary: Modifie une dépense existante
 *     tags:
 *       - Dépenses
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la dépense à modifier
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - montant
 *               - dateDepense
 *             properties:
 *               montant:
 *                 type: number
 *                 example: 15.99
 *               description:
 *                 type: string
 *                 example: "Café avec une amie"
 *               dateDepense:
 *                 type: string
 *                 format: date
 *                 example: "2024-02-20"
 *     responses:
 *       200:
 *         description: Dépense modifiée avec succès
 *       400:
 *         description: Règle métier non respectée (montant <= 0)
 *       404:
 *         description: Dépense introuvable
 */
router.put("/:id", authenticate, updateExpense);

/**
 * @swagger
 * /depenses/{id}:
 *   delete:
 *     summary: Supprime une dépense
 *     tags:
 *       - Dépenses
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la dépense à supprimer
 *     responses:
 *       200:
 *         description: Dépense supprimée avec succès
 *       404:
 *         description: Dépense introuvable
 */
router.delete("/:id", authenticate, deleteExpense);

/**
 * @swagger
 * /depenses/{id}/duplicate:
 *   post:
 *     summary: Duplique une dépense existante
 *     tags:
 *       - Dépenses
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la dépense à dupliquer
 *     responses:
 *       200:
 *         description: Dépense dupliquée avec succès
 *       404:
 *         description: Dépense introuvable
 */
router.post("/:id/duplicate", authenticate, duplicateExpense);

export default router;

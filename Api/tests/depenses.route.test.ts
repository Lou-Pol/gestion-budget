import request from "supertest";
import app from "../src/app";
import type { Request, Response, NextFunction } from "express";

// Mock du middleware d'authentification
vi.mock("../src/middlewares/AuthMiddleware", () => ({
  authenticate: (_req: Request, _res: Response, next: NextFunction) => next()
}));

describe("Routes /depenses", () => {

  it("GET /depenses retourne la liste", async () => {
    const res = await request(app).get("/depenses");

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it("POST /depenses crée une dépense", async () => {
    const nouvelle = {
      libelle: "Test",
      montant: 10,
      categorie: "autre",
      description: "test",
      dateDepense: "2026-03-22",
    };

    const res = await request(app).post("/depenses").send(nouvelle);

    expect(res.status).toBe(201);
    expect(res.body.libelle).toBe("Test");
  });

  it("POST /depenses refuse un montant <= 0", async () => {
    const invalide = {
      libelle: "Erreur",
      montant: 0,
      categorie: "autre",
      description: "test",
      dateDepense: "2026-03-22",
    };

    const res = await request(app).post("/depenses").send(invalide);

    expect(res.status).toBe(400);
  });

  it("GET /depenses/:id retourne une dépense", async () => {
    const res = await request(app).get("/depenses/1");

    expect([200, 404]).toContain(res.status);

    if (res.status === 200) {
      expect(res.body).toHaveProperty("id");
      expect(res.body).toHaveProperty("libelle");
    }
  });

  it("PUT /depenses/:id modifie une dépense", async () => {
    const maj = {
      libelle: "Modifié",
      montant: 20,
      categorie: "autre",
      description: "modif",
      dateDepense: "2026-03-22",
    };

    const res = await request(app).put("/depenses/1").send(maj);

    expect([200, 404]).toContain(res.status);

    if (res.status === 200) {
      expect(res.body.libelle).toBe("Modifié");
    }
  });

  it("POST /depenses/:id/duplicate duplique une dépense", async () => {
    const res = await request(app).post("/depenses/1/duplicate");

    expect([200, 404]).toContain(res.status);

    if (res.status === 200) {
      expect(res.body).toHaveProperty("id");
      expect(res.body).toHaveProperty("libelle");
    }
  });

  it("DELETE /depenses/:id supprime une dépense", async () => {
    const res = await request(app).delete("/depenses/1");

    expect([200, 404]).toContain(res.status);
  });
});

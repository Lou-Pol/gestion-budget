import api from "./client";

export interface Expense {
  id?: number;
  libelle: string;
  description: string;
  montant: number;
  dateDepense: string;
  categorie: string;
}

export async function getDepenses() {
  const res = await api.get("/depenses");
  return res.data;
}
export async function getDepenseById(id : number) {
  const res = await api.get(`/depenses/${id}`);
  return res.data;
}

export async function createDepense(expense: Expense) {
  const response = await api.post("/depenses", expense);
  return response.data; 
}

export async function deleteDepense(id: number) {
  await api.delete(`/depenses/${id}`);
}

export async function updateDepense(id: number, expense : Expense) {
  await api.put(`/depenses/${id}`, expense);
}

export async function duplicateDepense(id: number, expense : Expense) {
  await api.post(`/depenses/${id}/duplicate`, expense);
}

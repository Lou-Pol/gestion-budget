import FormulaireDepense from "../components/FormulaireDepense";
import { createDepense } from "../api/depense";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function FormulaireDepensePage() {
  const navigate = useNavigate();
  const [chargement, setChargement] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);

  async function handleValider(depense: any) {
    try {
      setChargement(true);
      setErreur(null);

      const nouvelle = await createDepense(depense);

      navigate(`/depenses/${nouvelle.id}`);
    } catch {
      setErreur("Impossible d'ajouter la dépense.");
    } finally {
      setChargement(false);
    }
  }

  return (
    <div className="detail-container">
      <h2>Nouvelle dépense</h2>
      <div className="detail-card">
        <FormulaireDepense
          onValider={handleValider}
          chargement={chargement}
          erreur={erreur}
        />
      </div>

    </div>
  );
}
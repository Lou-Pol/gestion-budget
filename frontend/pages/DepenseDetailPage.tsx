import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getDepenseById, updateDepense } from "../api/depense";

export default function DepenseDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [depense, setDepense] = useState<any>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    getDepenseById(Number(id)).then(setDepense);
  }, [id]);

  if (!depense) return <p>Chargement...</p>;

  async function handleSave() {
    try {
      setErrorMessage(null); // reset
      await updateDepense(depense.id, depense);
      navigate("/");
    } catch (error: any) {
      const msg =
        error.response?.data?.message ||
        error.response?.data ||
        "Une erreur est survenue lors de l’enregistrement";

      setErrorMessage(msg);
    }
  }

  return (
    <div className="detail-container">
      <h2>Détail de la dépense</h2>

      {errorMessage && (
        <div className="error-banner">
          {errorMessage}
        </div>
      )}

      <div className="detail-card">
        <label>Libellé</label>
        <input
          value={depense.libelle}
          onChange={(e) =>
            setDepense({ ...depense, libelle: e.target.value })
          }
        />

        <label>Montant</label>
        <input
          type="number"
          value={depense.montant}
          onChange={(e) =>
            setDepense({ ...depense, montant: Number(e.target.value) })
          }
        />

        <label>Catégorie</label>
        <select
          value={depense.categorie}
          onChange={(e) =>
            setDepense({ ...depense, categorie: e.target.value })
          }
        >
          <option value="alimentation">Alimentation</option>
          <option value="transport">Transport</option>
          <option value="loisirs">Loisirs</option>
          <option value="autre">Autre</option>
        </select>

        <label>Description</label>
        <textarea
          value={depense.description}
          onChange={(e) =>
            setDepense({ ...depense, description: e.target.value })
          }
        />

        <button className="btn-ajouter" onClick={handleSave}>
          Enregistrer
        </button>
      </div>
    </div>
  );
}

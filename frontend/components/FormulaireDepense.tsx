import { useState } from "react";

export default function FormulaireDepense({ onValider, chargement, erreur }: any) {
  // useState garde en mémoire la valeur saisie 
  const [libelle, setLibelle] = useState("");
  const [montant, setMontant] = useState("");
  const [categorie, setCategorie] = useState("autre");
  const [description, setDescription] = useState("");

  // Cette fonction appelée quand formulaire validé
  function handleSubmit(e: any) {
    e.preventDefault();
    onValider({
      libelle,
      montant: Number(montant), 
      categorie,
      description
    });

    // réinitialise les champs après validation
    setLibelle("");
    setMontant("");
    setCategorie("autre");
    setDescription("");
  }

  return (
    <form onSubmit={handleSubmit}>

      <input
        type="text"
        placeholder="Libellé"
        value={libelle}
        onChange={(e) => setLibelle(e.target.value)}
        required
      />

        <input
          type="number"
          placeholder="Montant"
          value={montant}
          onChange={(e) => setMontant(e.target.value)}
          required
        />

      <select value={categorie} onChange={(e) => setCategorie(e.target.value)}>
        <option value="alimentation">Alimentation</option>
        <option value="transport">Transport</option>
        <option value="loisirs">Loisirs</option>
        <option value="autre">Autre</option>
      </select>

      <textarea
        placeholder="Description (optionnel)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      {erreur && <p className="erreur">{erreur}</p>}

      <button type="submit" className="btn-ajouter" disabled={chargement}>
        {chargement ? "Ajout..." : "Ajouter"}
      </button>
    </form>
  );
}

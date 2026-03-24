import { Link } from "react-router-dom";

export default function ElementDepense({ depense, onSupprimer, onDupliquer }: any) {
    return (
        <li className="depense-item">

            <div className="depense-info">
                <strong>{depense.libelle}</strong>

                <span className="depense-meta">
                    {/* convertit la date ISO en date lisible */}
                    {depense.categorie} • {new Date(depense.dateDepense).toLocaleDateString()}
                </span>
            </div>
            <div className="actions">
                <Link to={`/depenses/${depense.id}`} className="btn-ajouter">
                    Voir
                </Link>
                <button className="btn-ajouter" onClick={() => onDupliquer(depense)}>
                    Dupliquer
                </button>
                <button className="btn-supprimer" onClick={() => onSupprimer(depense.id)}>
                    Supprimer
                </button>
            </div>
        </li>
    );
}

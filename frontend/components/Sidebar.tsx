import type { FC } from "react";
import { Link } from "react-router-dom";

interface SidebarProps {
  currentSection: string;
  onSectionChange: (section: string) => void;

  recherche: string;
  onRechercheChange: (value: string) => void;

  filtreCategorie: string;
  onFiltreChange: (value: string) => void;

  afficherGraphiques: boolean;
  onToggleGraphiques: () => void;
}

export const Sidebar: FC<SidebarProps> = ({
  filtreCategorie,
  onFiltreChange,
  afficherGraphiques,
  onToggleGraphiques
}) => {
  return (
    <aside className="sidebar">
      <h2 className="sidebar-title">Budget App</h2>

      <div className="sidebar-controls">

        <Link to="/depenses/nouvelle" className="btn-ajouter">
          Ajouter une dépense
        </Link>

        <button className="btn-graph-sidebar" onClick={onToggleGraphiques}>
          {afficherGraphiques ? "Masquer graphiques" : "Afficher graphiques"}
        </button>

        <label className="sidebar-label">Catégorie</label>
        <select
          value={filtreCategorie}
          onChange={(e) => onFiltreChange(e.target.value)}
          className="sidebar-select"
        >
          <option value="toutes">Toutes</option>
          <option value="alimentation">Alimentation</option>
          <option value="transport">Transport</option>
          <option value="loisirs">Loisirs</option>
          <option value="autre">Autre</option>
        </select>

      </div>
    </aside>
  );
};

import { useEffect, useMemo, useState } from "react";
import { getDepenses, createDepense, deleteDepense } from "../api/depense";
import ListeDepenses from "../components/ListeDepense";
import { motion, AnimatePresence } from "framer-motion";
import { MonthlyChart } from "../components/MonthlyChart";
import { BudgetEvolutionChart } from "../components/BudgetEvolutionChart";
import { Sidebar } from "../components/Sidebar";

export default function DepensesPage() {
  // Sidebar 
  const [section, setSection] = useState("depenses");

  // Données 
  const [depenses, setDepenses] = useState<any[]>([]);
  const [erreur, setErreur] = useState<string | null>(null);
  const [filtreCategorie, setFiltreCategorie] = useState("toutes");
  const [recherche, setRecherche] = useState("");
  const [page, setPage] = useState(1);
  const [afficherGraphiques, setAfficherGraphiques] = useState(false);
  const [selectedDay, setSelectedDay] = useState("");

  const ITEMS_PER_PAGE = 8;

  // Récupération des données 
  useEffect(() => {
    getDepenses().then((data) => {
      setDepenses(data);
      if (data.length > 0) {
        setSelectedDay(data[0].dateDepense.slice(0, 7));
      }
    });
  }, []);

  // Suppression 
  async function handleSuppression(id: number) {
    try {
      await deleteDepense(id);
      setDepenses((prev) => prev.filter((d) => d.id !== id));
    } catch {
      setErreur("Impossible de supprimer la dépense.");
    }
  }

  // Duplication
  async function handleDupliquer(depense: any) {
    try {
      const copie = {
        libelle: depense.libelle,
        montant: Number(depense.montant),
        categorie: depense.categorie,
        description: depense.description,
        dateDepense: new Date().toISOString()
      };

      const nouvelle = await createDepense(copie);
      setDepenses((prev) => [nouvelle, ...prev]);
    } catch {
      setErreur("Impossible de dupliquer la dépense.");
    }
  }

  // Recherche 
  const depensesRecherche = useMemo(() => {
    const r = recherche.toLowerCase();
    return depenses.filter(
      (d) =>
        d.libelle.toLowerCase().includes(r) ||
        (d.description ?? "").toLowerCase().includes(r) ||
        (d.categorie ?? "").toLowerCase().includes(r)
    );
  }, [depenses, recherche]);

  // Filtre catégorie 
  const depensesFiltrees =
    filtreCategorie === "toutes"
      ? depensesRecherche
      : depensesRecherche.filter((d) => d.categorie === filtreCategorie);

  // Pagination 
  const totalPages = Math.max(1, Math.ceil(depensesFiltrees.length / ITEMS_PER_PAGE));
  const depensesPage = depensesFiltrees.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  // Rendu 
  return (
    <div className="layout">
      <Sidebar
        currentSection={section}
        onSectionChange={setSection}
        recherche={recherche}
        onRechercheChange={(v) => {
          setRecherche(v);
          setPage(1);
        }}
        filtreCategorie={filtreCategorie}
        onFiltreChange={(v) => {
          setFiltreCategorie(v);
          setPage(1);
        }}
        afficherGraphiques={afficherGraphiques}
        onToggleGraphiques={() => setAfficherGraphiques((v) => !v)}
      />


      <main className="page-content">
        <div className="header-row">
          <h1>Gestion des dépenses</h1>
          
        </div>

        <input
          type="text"
          placeholder="Rechercher..."
          value={recherche}
          onChange={(e) => {
            setRecherche(e.target.value);
            setPage(1);
          }}
          className="input-recherche"
        />

        

        <AnimatePresence>
          {afficherGraphiques && (
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.25 }}
              className="zone-graphiques"
            >
              <MonthlyChart
                expenses={depenses}
                selectedDay={selectedDay}
                onDayChange={setSelectedDay}
              />
              <BudgetEvolutionChart expenses={depenses} />
            </motion.div>
          )}
        </AnimatePresence>

        {erreur && <p className="erreur">{erreur}</p>}

        <motion.div
          key={page}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2 }}
        >
          <ListeDepenses
            depenses={depensesPage}
            onSupprimer={handleSuppression}
            onDupliquer={handleDupliquer}
          />
        </motion.div>

        <div className="pagination">
          <button disabled={page === 1} onClick={() => setPage(page - 1)}>
            Précédent
          </button>

          <span>
            Page {page} / {totalPages}
          </span>

          <button disabled={page === totalPages} onClick={() => setPage(page + 1)}>
            Suivant
          </button>
        </div>
      </main>
    </div>
  );
}

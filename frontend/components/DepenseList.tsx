import { FC } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Définition du type d'une dépense.
interface Expense {
  id: number;
  libelle: string;
  description: string;
  montant: number;
  dateDepense: string;
  categorie: string;
}

interface ExpenseListProps {
  expenses: Expense[];
}

export const ExpenseList: FC<ExpenseListProps> = ({ expenses }) => {
  return (
    <div className="expense-list">
      {/* composant de Framer Motion permet d'animer apparition / la disparition d'éléments*/}
      <AnimatePresence>
        {expenses.map((exp) => (/* motion.div remplace <div>  mais avec des animations intégrées*/
          <motion.div
            key={exp.id} 
            // Animation quand l'élément apparaît
            initial={{ opacity: 0, y: 10 }}

            // Animation quand l'élément visible
            animate={{ opacity: 1, y: 0 }}

            // Animation quand l'élément disparaît 
            exit={{ opacity: 0, y: -10 }}

            // Durée de l'animation
            transition={{ duration: 0.2 }}

            className="expense-card"
          >
            {/* En-tête de la carte */}
            <div className="expense-header">
              <h3>{exp.libelle}</h3>

              {/* permet d'afficher 2 décimales*/}
              <span className="expense-amount">
                {exp.montant.toFixed(2)} €
              </span>
            </div>
            <div className="expense-meta">
              <span>{exp.categorie}</span>
              <span>{exp.dateDepense}</span>
            </div>
            <p className="expense-description">{exp.description}</p>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

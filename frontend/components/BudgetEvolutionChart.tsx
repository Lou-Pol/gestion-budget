import type { FC } from "react";
import {  useMemo } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

//Interface pour définir la dépence 

interface Expense {
  id: number;
  libelle: string;
  description: string;
  montant: number;
  dateDepense: string;
  categorie: string;
}

interface BudgetEvolutionChartProps {
  expenses: Expense[];
}

export const BudgetEvolutionChart: FC<BudgetEvolutionChartProps> = ({ expenses }) => {
  // utilisé pour éviter de recalculer les données du graphique
  const data = useMemo(() => {

    // objet qui va regrouper les montants par jour
    const byDay: Record<string, number> = {};

    expenses.forEach((e) => {

      const d = e.dateDepense.slice(0, 10)
      //slice pour enlever l'heure
      

      // ajoute le montant dans le jour correspondant.
      // Si le jout n'existe pas encore, on le crée avec 0.
      byDay[d] = (byDay[d] || 0) + e.montant;
    });

    // transforme l'objet en tableau    
    return Object.entries(byDay)
      .sort(([a], [b]) => (a < b ? -1 : 1))
      .map(([day, total]) => ({ day, total }));
  }, [expenses]); // Le calcul se refait uniquement si expenses change

  return (
    <div className="budget-evolution-chart">
      <h2>Évolution du budget</h2>

      <ResponsiveContainer width="100%" height={300}>
        {/* LineChart composant principal du graphique en courbe */}
        <LineChart data={data}>
          {/* Ajoute un quadrillage en arrière-plan */}
          <CartesianGrid strokeDasharray="3 3" />

          {/* Axe horizontal affiche les jours */}
          <XAxis dataKey="day" />

          {/* Axe vertical Recharts calcule automatiquement l'échelle */}
          <YAxis />
          <Tooltip />

          {/* La courbe elle-même */}
          <Line
            type="monotone"   
            dataKey="total"   
            stroke="#1DB954"  
            strokeWidth={2}  
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

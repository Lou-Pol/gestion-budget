import type { FC } from "react";
import { useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

// Définition du type d'une dépense
interface Expense {
  id: number;
  libelle: string;
  description: string;
  montant: number;
  dateDepense: string;
  categorie: string;
}

interface MonthlyChartProps {
  expenses: Expense[];
  selectedDay: string;              
  onDayChange: (month: string) => void; // Fonction pour changer de jour
}

export const MonthlyChart: FC<MonthlyChartProps> = ({
  expenses,
  selectedDay,
  onDayChange,
}) => {

  const months = useMemo(() => {
    const set = new Set<string>();

    expenses.forEach((e) => set.add(e.dateDepense.slice(0, 10)));

    return Array.from(set).sort();
  }, [expenses]);

  const dailyExpenses = expenses.filter(
    (e) => e.dateDepense.slice(0, 10) === selectedDay
  );

  const total = dailyExpenses.reduce((sum, e) => sum + e.montant, 0);

  // Recharts attend un tableau d'objets
  const data = dailyExpenses.map((e) => ({
    libelle: e.libelle,
    montant: e.montant,
  }));

  return (
    <div className="monthly-chart">
      <div className="monthly-header">

        <select value={selectedDay} onChange={(e) => onDayChange(e.target.value)}>
          {months.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>

        <span>Total du jour : {total.toFixed(2)} €</span>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="libelle" />

          <YAxis />

          <Tooltip />

          <Bar dataKey="montant" fill="#1DB954" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

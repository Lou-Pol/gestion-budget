import ElementDepense from "./ElementDepense";

export default function ListeDepenses({ depenses, onSupprimer, onDupliquer }: any) {

  // Si liste vide  affiche un message 
  if (!depenses || depenses.length === 0) {
    return <p className="liste-vide">Aucune dépense enregistrée.</p>;
  }

  return (
    <ul className="liste-depenses">
      {depenses.map((d: any) => (
        <ElementDepense
          key={d.id}            
          depense={d}          
          onSupprimer={onSupprimer} 
          onDupliquer={onDupliquer} 
        />
      ))}
    </ul>
  );
}

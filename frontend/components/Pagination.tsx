import { FC } from "react";

interface PaginationProps {
  currentPage: number;               
  totalItems: number;                
  itemsPerPage: number;              
  onPageChange: (page: number) => void; 
}

export const Pagination: FC<PaginationProps> = ({
  currentPage,
  totalItems,
  itemsPerPage,
  onPageChange,
}) => {

  // calcule le nombre total de pages
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));

  // crée un tableau contenant toutes les pages
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  // Si une seule page, on n’affiche rien 
  if (totalPages <= 1) return null;

  return (
    <div className="pagination">

      <button
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        Précédent
      </button>

      {pages.map((p) => (
        <button
          key={p}
          className={p === currentPage ? "active" : ""} 
          onClick={() => onPageChange(p)}
        >
          {p}
        </button>
      ))}

      <button
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Suivant
      </button>
    </div>
  );
};

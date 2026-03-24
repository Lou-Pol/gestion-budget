import { FC } from "react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export const SearchBar: FC<SearchBarProps> = ({ value, onChange }) => {
  return (
    <div className="search-bar">
      <input
        type="text"
        className="search-bar-input"
        placeholder="Rechercher une dépense..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
};

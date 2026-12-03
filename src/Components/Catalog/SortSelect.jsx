import { ArrowUpDown } from "lucide-react";
import { SORT_OPTIONS } from "../../utils/catalog";

function SortSelect({ value, onChange }) {
  return (
    <label className="flex min-h-11 items-center gap-2 rounded-lg border border-line bg-card px-3 py-2">
      <ArrowUpDown className="h-4 w-4 text-accent" />

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Сортировка товаров"
        className="bg-card text-base text-ink outline-none sm:text-sm"
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export default SortSelect;
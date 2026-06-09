import { useState } from "react";
import { Search } from "lucide-react";

export interface MenuFilters {
  search: string;
  dietary: string[];
  priceRange: [number, number];
}

interface MenuFilterProps {
  onFiltersChange: (filters: MenuFilters) => void;
}

const DIETARY_OPTIONS = [
  { id: "vegetarian", label: "Vegetarian" },
  { id: "vegan", label: "Vegan" },
  { id: "glutenfree", label: "Gluten-free" },
  { id: "halal", label: "Halal" },
  { id: "spicy", label: "Spicy" },
];

export function MenuFilter({ onFiltersChange }: MenuFilterProps) {
  const [search, setSearch] = useState("");
  const [dietary, setDietary] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  const handleSearchChange = (value: string) => {
    setSearch(value);
    onFiltersChange({
      search: value,
      dietary,
      priceRange: [0, 100],
    });
  };

  const handleDietaryToggle = (id: string) => {
    const newDietary = dietary.includes(id)
      ? dietary.filter((d) => d !== id)
      : [...dietary, id];
    setDietary(newDietary);
    onFiltersChange({
      search,
      dietary: newDietary,
      priceRange: [0, 100],
    });
  };

  const hasActiveFilters = search || dietary.length > 0;

  return (
    <div className="mb-8 space-y-4">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/40" />
        <input
          type="text"
          placeholder="Search menu items..."
          value={search}
          onChange={(e) => handleSearchChange(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 border border-border rounded bg-background focus:outline-none focus:ring-2 focus:ring-brass text-sm"
        />
      </div>

      <button
        onClick={() => setShowFilters(!showFilters)}
        className="flex items-center gap-2 text-sm text-foreground/70 hover:text-foreground transition"
      >
        <span className="inline-flex items-center justify-center w-5 h-5 bg-brass/20 text-brass rounded text-xs font-medium">
          {dietary.length}
        </span>
        {showFilters ? "Hide" : "Show"} dietary filters
      </button>

      {showFilters && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2">
          {DIETARY_OPTIONS.map((option) => (
            <label
              key={option.id}
              className="flex items-center gap-2 cursor-pointer p-2 rounded hover:bg-secondary transition"
            >
              <input
                type="checkbox"
                checked={dietary.includes(option.id)}
                onChange={() => handleDietaryToggle(option.id)}
                className="w-4 h-4 rounded accent-brass"
              />
              <span className="text-sm">{option.label}</span>
            </label>
          ))}
        </div>
      )}

      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-foreground/60">Active filters:</span>
          {search && (
            <span className="inline-flex items-center gap-2 bg-brass/10 text-brass px-2.5 py-1 rounded text-xs">
              "{search}"
              <button
                onClick={() => handleSearchChange("")}
                className="hover:text-brass/70"
                aria-label="Clear search"
              >
                ×
              </button>
            </span>
          )}
          {dietary.map((d) => (
            <span
              key={d}
              className="inline-flex items-center gap-2 bg-spice/10 text-spice px-2.5 py-1 rounded text-xs"
            >
              {DIETARY_OPTIONS.find((opt) => opt.id === d)?.label}
              <button
                onClick={() => handleDietaryToggle(d)}
                className="hover:text-spice/70"
                aria-label={`Remove ${d} filter`}
              >
                ×
              </button>
            </span>
          ))}
          <button
            onClick={() => {
              setSearch("");
              setDietary([]);
              setShowFilters(false);
              onFiltersChange({
                search: "",
                dietary: [],
                priceRange: [0, 100],
              });
            }}
            className="text-xs text-foreground/50 hover:text-foreground underline ml-2"
          >
            Clear all
          </button>
        </div>
      )}
    </div>
  );
}
import React from "react";

interface FilterButtonProps {
  filters: Record<string, boolean>;
  setFilters: (filters: Record<string, boolean>) => void;
}

const filterLabels: Record<string, string> = {
  karaoke: "Karaoke",
  bingo: "Bingo",
  danceFloor: "Dance Floor",
  rooftop: "Rooftop",
  trivia: "Trivia / Quiz Night",
  petFriendly: "Pet Friendly",
  largeGroups: "Fits Large Groups",
};

export default function FilterButton({ filters, setFilters }: FilterButtonProps) {
  const handleChange = (key: string) => {
    setFilters({
      ...filters,
      [key]: !filters[key],
    });
  };

  return (
    <div className="absolute top-4 left-4 bg-white shadow-lg rounded-xl p-4 z-[1000] w-56">
      <h3 className="font-bold text-lg mb-2">Filters</h3>
      <div className="space-y-2">
        {Object.keys(filterLabels).map((key) => (
          <label key={key} className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={filters[key]}
              onChange={() => handleChange(key)}
              className="cursor-pointer"
            />
            {filterLabels[key]}
          </label>
        ))}
      </div>
    </div>
  );
}

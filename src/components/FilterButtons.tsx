import type { FilterStatus } from "../Task";

interface FilterButtonsProps {
  currentFilter: FilterStatus; // 'All' | 'Active' | 'Completed'
  onFilterChange: (status: FilterStatus) => void; // Tells parent which one was picked
}

const FilterButtons = ({
  currentFilter,
  onFilterChange,
}: FilterButtonsProps) => {
  const options: FilterStatus[] = ["All", "Active", "Completed"];

  return (
    <div style={{ margin: "15px 0", display: "flex", gap: "5px" }}>
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onFilterChange(option)}
          style={{
            backgroundColor: currentFilter === option ? "#007bff" : "#f0f0f0",
            color: currentFilter === option ? "white" : "black",
            cursor: "pointer",
          }}
        >
          {option}
        </button>
      ))}
    </div>
  );
};

export default FilterButtons;

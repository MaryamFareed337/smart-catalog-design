import { X } from "lucide-react";

interface FilterChipProps {
  label: string;
  active?: boolean;
  onToggle?: () => void;
  onRemove?: () => void;
  removable?: boolean;
}

export const FilterChip = ({ label, active = false, onToggle, onRemove, removable = false }: FilterChipProps) => {
  return (
    <button
      onClick={removable ? onRemove : onToggle}
      className={`
        inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200
        ${active 
          ? "bg-primary text-primary-foreground shadow-sm" 
          : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
        }
      `}
    >
      {label}
      {removable && (
        <X className="w-3.5 h-3.5" />
      )}
    </button>
  );
};

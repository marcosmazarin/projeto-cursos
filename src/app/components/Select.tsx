import React, { useState } from "react";
import { ChevronDown, Star } from "lucide-react";

interface SelectOption {
  value: string;
  label: string;
  isFavorite?: boolean;
}

interface SelectProps {
  label?: string;
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  onToggleFavorite?: (value: string) => void;
  error?: string;
  disabled?: boolean;
}

export function Select({
  label,
  options,
  value,
  onChange,
  placeholder = "Selecione...",
  onToggleFavorite,
  error,
  disabled = false,
}: SelectProps) {
  const [isOpen, setIsOpen] = useState(false);

  const sortedOptions = [...options].sort((a, b) => {
    if (a.isFavorite && !b.isFavorite) return -1;
    if (!a.isFavorite && b.isFavorite) return 1;
    return 0;
  });

  const selectedOption = options.find((opt) => opt.value === value);

  return (
    <div className="flex flex-col gap-2 relative">
      {label && <label className="text-foreground">{label}</label>}
      
      <button
        type="button"
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className={`px-4 py-3 bg-input-background border border-border rounded-[var(--radius-input)] text-foreground flex items-center justify-between transition-all ${
          disabled ? "opacity-50 cursor-not-allowed" : "hover:ring-2 hover:ring-ring cursor-pointer"
        }`}
      >
        <span>{selectedOption ? selectedOption.label : placeholder}</span>
        <ChevronDown className={`w-5 h-5 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute top-full left-0 right-0 mt-2 bg-popover border border-border rounded-[var(--radius)] shadow-lg max-h-64 overflow-y-auto z-20">
            {sortedOptions.map((option) => (
              <div
                key={option.value}
                className="flex items-center gap-2 px-4 py-3 hover:bg-muted cursor-pointer group"
              >
                <div
                  className="flex-1 text-popover-foreground"
                  onClick={() => {
                    onChange(option.value);
                    setIsOpen(false);
                  }}
                >
                  {option.label}
                </div>
                {onToggleFavorite && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavorite(option.value);
                    }}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Star
                      className={`w-5 h-5 ${option.isFavorite ? "fill-accent text-accent" : "text-border"}`}
                    />
                  </button>
                )}
              </div>
            ))}
          </div>
        </>
      )}

      {error && <span className="text-destructive">{error}</span>}
    </div>
  );
}
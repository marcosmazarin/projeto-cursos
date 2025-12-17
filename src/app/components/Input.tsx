import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, className = "", ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-2">
      {label && <label className="text-foreground">{label}</label>}
      <input
        className={`px-4 py-3 bg-input-background border border-border rounded-[var(--radius-input)] text-foreground outline-none focus:ring-2 focus:ring-ring transition-all ${className}`}
        {...props}
      />
      {error && <span className="text-destructive">{error}</span>}
    </div>
  );
}

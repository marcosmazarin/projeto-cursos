import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  children: React.ReactNode;
}

export function Button({ 
  variant = "primary", 
  children, 
  className = "",
  disabled,
  ...props 
}: ButtonProps) {
  const baseStyles = "px-6 py-3 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variantStyles = {
    primary: "bg-primary text-primary-foreground hover:opacity-90",
    secondary: "bg-secondary text-secondary-foreground hover:opacity-90",
    outline: "border-2 border-border text-foreground hover:bg-muted",
  };

  const radiusStyle = "rounded-[var(--radius-button)]";

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${radiusStyle} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}

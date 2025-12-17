import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export function Card({ children, className = "" }: CardProps) {
  return (
    <div className={`bg-card rounded-[var(--radius-card)] p-6 ${className}`}>
      {children}
    </div>
  );
}

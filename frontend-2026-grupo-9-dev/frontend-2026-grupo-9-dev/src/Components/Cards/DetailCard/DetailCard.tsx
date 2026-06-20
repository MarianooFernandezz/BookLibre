import React from "react";

export interface CardProps {
  children?: React.ReactNode;
  className?: string;
  padding?: string; 
}

export function DetailCard ({
  children,
  className = "",
  padding = "p-6",
}: CardProps) {
  const baseStyle = "bg-white shadow-sm border border-gray-100 rounded-2xl";

  return (
    <div className={`${baseStyle} ${padding} ${className}`}>
      {children}
    </div>
  );
};
import { ReactNode } from "react";

interface GridProps {
  children: ReactNode;
  className?: string;
  cols?: 1 | 2 | 3 | 4 | 5 | 6;
  gap?: "sm" | "md" | "lg" | "xl";
  responsive?: boolean;
}

export default function Grid({
  children,
  className = "",
  cols = 3,
  gap = "lg",
  responsive = true,
}: GridProps) {
  const colsClass = {
    1: "grid-cols-1",
    2: "grid-cols-2",
    3: "grid-cols-3",
    4: "grid-cols-4",
    5: "grid-cols-5",
    6: "grid-cols-6",
  };

  const gapClass = {
    sm: "gap-4",
    md: "gap-6",
    lg: "gap-8",
    xl: "gap-12",
  };

  const responsiveClass = responsive
    ? {
        1: "grid-cols-1",
        2: "md:grid-cols-2",
        3: "md:grid-cols-2 lg:grid-cols-3",
        4: "md:grid-cols-2 lg:grid-cols-4",
        5: "md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5",
        6: "md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6",
      }
    : colsClass;

  return (
    <div
      className={`
        grid
        ${responsiveClass[cols]}
        ${gapClass[gap]}
        ${className}
      `}
    >
      {children}
    </div>
  );
}

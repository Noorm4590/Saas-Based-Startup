import { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "article" | "main";
  fullWidth?: boolean;
}

export default function Container({
  children,
  className = "",
  as: Component = "div",
  fullWidth = false,
}: ContainerProps) {
  const baseClass = fullWidth
    ? "w-full"
    : "section-container";

  return (
    <Component className={`${baseClass} ${className}`}>
      {children}
    </Component>
  );
}

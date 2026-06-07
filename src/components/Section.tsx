import { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  withDivider?: boolean;
  dividerPosition?: "top" | "bottom" | "both";
  bgVariant?: "default" | "secondary" | "accent";
}

export default function Section({
  children,
  className = "",
  id,
  withDivider = false,
  dividerPosition = "top",
  bgVariant = "default",
}: SectionProps) {
  const bgClasses = {
    default: "bg-white dark:bg-navy-950",
    secondary: "bg-navy-100/20 dark:bg-navy-900/50",
    accent: "bg-gradient-to-r from-white dark:from-navy-900 via-teal-50/50 dark:via-teal-900/10 to-white dark:to-navy-900",
  };

  const dividerClasses = {
    top: "border-t border-navy-200 dark:border-navy-800/50",
    bottom: "border-b border-navy-200 dark:border-navy-800/50",
    both: "border-t border-b border-navy-200 dark:border-navy-800/50",
  };

  return (
    <section
      id={id}
      className={`
        section-padding
        ${bgClasses[bgVariant]}
        ${withDivider ? dividerClasses[dividerPosition] : ""}
        ${className}
      `}
    >
      {children}
    </section>
  );
}

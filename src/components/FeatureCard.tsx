import { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  badge?: string;
  href?: string;
  onClick?: () => void;
}

export default function FeatureCard({
  icon: Icon,
  title,
  description,
  badge,
  href,
  onClick,
}: FeatureCardProps) {
  const content = (
    <>
      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-teal-200/50 dark:from-teal-500/20 to-lime-200/50 dark:to-lime-500/20 border border-teal-300/50 dark:border-teal-500/30 text-teal-700 dark:text-teal-300">
        <Icon size={24} />
      </div>
      {badge && <div className="badge mb-3">{badge}</div>}
      <h3 className="mb-2 text-lg font-bold text-navy-950 dark:text-white">{title}</h3>
      <p className="text-sm leading-relaxed text-navy-600 dark:text-navy-300">{description}</p>
    </>
  );

  if (href) {
    return (
      <a href={href} className="card-hover block focus-ring">
        {content}
      </a>
    );
  }

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className="card-hover block w-full text-left focus-ring">
        {content}
      </button>
    );
  }

  return <div className="card">{content}</div>;
}

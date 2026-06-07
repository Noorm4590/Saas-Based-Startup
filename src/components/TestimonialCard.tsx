import { Star } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  role: string;
  content: string;
  avatar?: string;
  rating?: number;
}

export default function TestimonialCard({
  name,
  role,
  content,
  avatar,
  rating = 5,
}: TestimonialCardProps) {
  return (
    <div className="card">
      {/* Rating */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: rating }).map((_, i) => (
          <Star
            key={i}
            size={16}
            className="fill-lime-600 text-lime-600 dark:fill-lime-400 dark:text-lime-400"
          />
        ))}
      </div>

      {/* Content */}
      <p className="mb-6 leading-relaxed text-navy-700 dark:text-navy-300">
        &quot;{content}&quot;
      </p>

      {/* Author */}
      <div className="flex items-center gap-3">
        {avatar ? (
          <img
            src={avatar}
            alt={name}
            className="h-10 w-10 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-950 text-sm font-bold text-white dark:bg-white dark:text-navy-950">
            {avatar || name.charAt(0)}
          </div>
        )}
        <div>
          <h4 className="text-sm font-semibold text-navy-900 dark:text-white">{name}</h4>
          <p className="text-xs text-navy-700 dark:text-navy-300">{role}</p>
        </div>
      </div>
    </div>
  );
}

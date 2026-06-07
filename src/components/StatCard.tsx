interface StatCardProps {
  label: string;
  value: string;
  suffix?: string;
  prefix?: string;
}

export default function StatCard({
  label,
  value,
  suffix,
  prefix,
}: StatCardProps) {
  return (
    <div className="text-center">
      <div className="flex items-baseline justify-center gap-1">
        {prefix && <span className="text-2xl font-bold text-teal-700 dark:text-teal-300 sm:text-3xl">{prefix}</span>}
        <div className="text-3xl font-black text-navy-950 dark:text-white sm:text-4xl lg:text-5xl">
          {value}
        </div>
        {suffix && <span className="text-2xl font-bold text-teal-700 dark:text-teal-300 sm:text-3xl">{suffix}</span>}
      </div>
      <p className="mt-2 text-sm font-semibold text-navy-600 dark:text-navy-300 sm:text-base">
        {label}
      </p>
    </div>
  );
}

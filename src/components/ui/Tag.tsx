interface TagProps {
  children: React.ReactNode;
  variant?: "default" | "accent";
}

export default function Tag({ children, variant = "default" }: TagProps) {
  const variants = {
    default: "bg-surface-card text-ink-muted border border-black/5 hover:bg-orange-50 hover:text-orange-600 hover:border-orange-200 dark:hover:bg-orange-500/10 dark:hover:text-orange-400 dark:hover:border-orange-500/20",
    accent: "bg-orange-50 text-orange-700 border border-orange-200 dark:bg-orange-500/10 dark:text-orange-400 dark:border-orange-500/20",
  };

  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-xs font-medium transition-colors duration-300 ${variants[variant]}`}
    >
      {children}
    </span>
  );
}

interface SectionHeadingProps {
  id?: string;
  title: string;
  subtitle?: string | React.ReactNode;
  action?: React.ReactNode;
}

export default function SectionHeading({
  id,
  title,
  subtitle,
  action,
}: SectionHeadingProps) {
  return (
    <div id={id} className="mb-12 flex items-end justify-between">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-orange-400 font-coda md:text-4xl">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2.5 text-base text-ink-muted md:text-lg">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="hidden sm:block">{action}</div>}
    </div>
  );
}

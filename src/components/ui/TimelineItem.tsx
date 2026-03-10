import { FC, ReactNode } from 'react';

type TimelineItemProps = {
  title: string;
  subtitle?: string;
  meta?: string;
  period?: string;
  location?: string;
  children?: ReactNode;
  technologies?: string[];
};

export const TimelineItem: FC<TimelineItemProps> = ({
  title,
  subtitle,
  meta,
  period,
  location,
  children,
  technologies
}) => {
  return (
    <li className="relative flex gap-4 pb-8 last:pb-0 " >
      <div className="relative flex flex-col items-center">
        <div className="timeline-dot mt-1 h-5 w-5 rounded-full bg-primary-500 dark:bg-primary-400" />
      </div>
      <div className="flex-1">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-stone-800 dark:text-zinc-100 md:text-base">
              {title}
            </h3>
            {subtitle && (
              <p className="text-xs text-stone-600 dark:text-zinc-400 md:text-sm">{subtitle}</p>
            )}
          </div>
          <div className="text-right text-xs text-stone-500 dark:text-zinc-500">
            {period && <p>{period}</p>}
            {location && <p className="mt-0.5">{location}</p>}
          </div>
        </div>
        {meta && (
          <p className="mt-1 text-xs font-medium text-primary-600 dark:text-primary-400">{meta}</p>
        )}
        {children && (
          <div className="mt-2 text-xs text-stone-600 dark:text-zinc-400 md:text-sm">
            {children}
          </div>
        )}
        {technologies && technologies.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-2">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-stone-200/80 bg-stone-100/90 px-2.5 py-1 text-[11px] text-stone-600 dark:border-zinc-700/80 dark:bg-zinc-800/80 dark:text-zinc-400"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>
    </li>
  );
};

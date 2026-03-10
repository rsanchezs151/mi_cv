import { FC, ReactNode } from 'react';
import { IconBriefcase, IconCode, IconGraduationCap, IconBook, IconMail } from '../ui/Icons';

type SectionIcon = 'briefcase' | 'code' | 'graduation' | 'book' | 'mail';

type SectionProps = {
  id?: string;
  title: string;
  eyebrow?: string;
  icon?: SectionIcon;
  children: ReactNode;
};

const iconMap = {
  briefcase: IconBriefcase,
  code: IconCode,
  graduation: IconGraduationCap,
  book: IconBook,
  mail: IconMail
};

const iconColors: Record<SectionIcon, string> = {
  briefcase: 'text-amber-500 dark:text-amber-400',
  code: 'text-emerald-500 dark:text-emerald-400',
  graduation: 'text-blue-500 dark:text-blue-400',
  book: 'text-violet-500 dark:text-violet-400',
  mail: 'text-rose-500 dark:text-rose-400'
};

export const Section: FC<SectionProps> = ({ id, title, eyebrow, icon, children }) => {
  const Icon = icon ? iconMap[icon] : null;
  const colorClass = icon ? iconColors[icon] : '';

  return (
    <section id={id} className="scroll-mt-24 sm:scroll-mt-28">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          {Icon && (
            <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-stone-200/80 bg-white/80 dark:border-zinc-700/80 dark:bg-zinc-900/80 ${colorClass}`}>
              <Icon className="h-5 w-5" />
            </span>
          )}
          <div>
            {eyebrow && (
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-600/90 dark:text-primary-400/90">
                {eyebrow}
              </p>
            )}
            <h2 className="mt-1 text-xl font-semibold text-stone-800 dark:text-zinc-100 md:text-2xl">
              {title}
            </h2>
          </div>
        </div>
      </div>
      <div className="section-padding">{children}</div>
    </section>
  );
};

import { FC } from 'react';
import { Card } from '../ui/Card';
import { IconGraduationCap } from '../ui/Icons';
import { useLanguage } from '../../contexts/LanguageContext';
import { translations } from '../../translations';

type EducationItem = {
  institution: string;
  location: string;
  degree: string;
  specialization?: string;
  graduationDate?: string;
};

type EducationSectionProps = { education: EducationItem[] };

export const EducationSection: FC<EducationSectionProps> = ({ education }) => {
  const { lang } = useLanguage();
  const t = translations[lang].education;

  return (
    <div className="hero-gradient grid gap-4 sm:grid-cols-2">
      {education.map((item) => (
        <Card key={item.institution} className="p-5 md:p-6">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary-600/90 dark:text-primary-400/90">
            <IconGraduationCap className="h-4 w-4" />
            {t.formal}
          </p>
          <h3 className="mt-1 text-sm font-semibold text-stone-800 dark:text-zinc-100 md:text-base">
            {item.degree}
          </h3>
          {item.specialization && (
            <p className="text-xs text-stone-600 dark:text-zinc-400 md:text-sm">
              {item.specialization}
            </p>
          )}
          <p className="mt-2 text-xs text-stone-500 dark:text-zinc-500 md:text-sm">
            {item.institution} · {item.location}
          </p>
          {item.graduationDate && (
            <p className="mt-1 text-xs text-stone-400 dark:text-zinc-600">
              {t.graduationDate}: {item.graduationDate}
            </p>
          )}
        </Card>
      ))}
    </div>
  );
};

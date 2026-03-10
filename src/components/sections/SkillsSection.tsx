import { FC } from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { IconUser, IconBriefcase, IconCode, IconGraduationCap } from '../ui/Icons';
import { useLanguage } from '../../contexts/LanguageContext';
import { translations } from '../../translations';

type Skills = {
  personal: string[];
  technical: {
    projectManagement: string[];
    programmingLanguages: { expert: string[]; intermediate: string[]; basic: string[] };
    servers: string[];
    frameworksAndTools: string[];
  };
};

type SkillsSectionProps = { skills: Skills };

export const SkillsSection: FC<SkillsSectionProps> = ({ skills }) => {
  const { lang } = useLanguage();
  const t = translations[lang].skills;

  
  return (
    <div className="hero-gradient grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1.6fr)]">
      <Card className="p-5 md:p-6">
        <h3 className="flex items-center gap-2 text-sm font-semibold text-stone-800 dark:text-zinc-100 md:text-base">
          <IconUser className="h-4 w-4 text-primary-500 dark:text-primary-400" />
          {t.personal}
        </h3>
        <p className="mt-1 text-xs text-stone-500 dark:text-zinc-500 md:text-sm">
          {t.personalDesc}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {skills.personal.map((item) => (
            <Badge key={item}>{item}</Badge>
          ))}
        </div>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="p-5 md:p-6">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-stone-800 dark:text-zinc-100">
            <IconBriefcase className="h-4 w-4 text-amber-500 dark:text-amber-400" />
            {t.projectMgmt}
          </h3>
          <p className="mt-1 text-xs text-stone-500 dark:text-zinc-500">
            {t.projectMgmtDesc}
          </p>
          <ul className="mt-3 list-disc space-y-1 pl-4 text-xs text-stone-600 dark:text-zinc-400 md:text-sm">
            {skills.technical.projectManagement.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Card>

        <Card className="p-5 md:p-6">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-stone-800 dark:text-zinc-100">
            <IconCode className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />
            {t.programmingLanguages}
          </h3>
          <div className="mt-3 space-y-2 text-xs text-stone-600 dark:text-zinc-400 md:text-sm">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-zinc-500">
                {t.expert}
              </p>
              <p className="mt-1">{skills.technical.programmingLanguages.expert.join(' · ')}</p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-zinc-500">
                {t.intermediate}
              </p>
              <p className="mt-1">
                {skills.technical.programmingLanguages.intermediate.join(' · ')}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-zinc-500">
                {t.basic}
              </p>
              <p className="mt-1">{skills.technical.programmingLanguages.basic.join(' · ')}</p>
            </div>
          </div>
        </Card>

        <Card className="p-5 md:p-6 sm:col-span-2 lg:col-span-1">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-stone-800 dark:text-zinc-100">
            <IconGraduationCap className="h-4 w-4 text-blue-500 dark:text-blue-400" />
            {t.servers}
          </h3>
          <p className="mt-1 text-xs text-stone-500 dark:text-zinc-500">{t.serversDesc}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {skills.technical.servers.map((s) => (
              <Badge key={s}>{s}</Badge>
            ))}
          </div>
        </Card>

        <Card className="p-5 md:p-6 sm:col-span-2 lg:col-span-1">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-stone-800 dark:text-zinc-100">
            <IconCode className="h-4 w-4 text-violet-500 dark:text-violet-400" />
            {t.frameworksTools}
          </h3>
          <p className="mt-1 text-xs text-stone-500 dark:text-zinc-500">{t.frameworksToolsDesc}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {skills.technical.frameworksAndTools.map((tool) => (
              <Badge key={tool}>{tool}</Badge>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

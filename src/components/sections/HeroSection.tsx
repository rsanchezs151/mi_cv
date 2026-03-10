import { FC } from 'react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { IconMail, IconLinkedIn, IconMapPin, IconBriefcase, IconCode, IconUser } from '../ui/Icons';
import { useLanguage } from '../../contexts/LanguageContext';
import { translations } from '../../translations';

type Basics = {
  fullName: string;
  title: string;
  location: { city: string; state: string; country: string };
  contact: { phone: string; email: string; linkedin: string };
  summary: string;
};

type HeroSectionProps = { basics: Basics };

export const HeroSection: FC<HeroSectionProps> = ({ basics }) => {
  const { lang } = useLanguage();
  const t = translations[lang].hero;
  const { fullName, title, location, contact, summary } = basics;

  return (
    <section className="hero-gradient section-padding grid gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,1.4fr)] md:items-center">
      <div className="space-y-4 sm:space-y-5">
        <Badge variant="primary" className="inline-flex items-center gap-1.5">
          <IconUser className="h-3.5 w-3.5 text-primary-600 dark:text-primary-400" />
          {t.badge}
        </Badge>
        <h1 className="text-2xl font-semibold tracking-tight text-stone-800 dark:text-zinc-100 sm:text-3xl md:text-4xl lg:text-5xl">
          {fullName}
        </h1>
        <p className="text-base font-medium text-primary-600 dark:text-primary-400 md:text-lg">
          {title}
        </p>
        <p className="max-w-xl text-sm leading-relaxed text-stone-600 dark:text-zinc-300 md:text-base">
          {summary}
        </p>

        <div className="flex flex-wrap items-center gap-3 text-xs text-stone-500 dark:text-zinc-400 md:text-sm">
          <span className="inline-flex items-center gap-2 rounded-full border border-stone-200/80 bg-stone-100/80 px-3 py-1 dark:border-zinc-700/80 dark:bg-zinc-800/60">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            {t.available}
          </span>
          <span className="inline-flex items-center gap-2">
            <IconMapPin className="h-3.5 w-3.5 shrink-0 text-amber-500 dark:text-amber-400" />
            {location.city}, {location.state}, {location.country}
          </span>
        </div>

        <div className="flex flex-wrap gap-3">
          <a href={`mailto:${contact.email}`}>
            <Button variant="primary" className="inline-flex items-center gap-2">
              <IconMail className="h-4 w-4" />
              {t.contactEmail}
            </Button>
          </a>
          <a href={contact.linkedin} target="_blank" rel="noreferrer">
            <Button variant="ghost" className="inline-flex items-center gap-2">
              <IconLinkedIn className="h-4 w-4 text-[#0A66C2]" />
              {t.viewLinkedIn}
            </Button>
          </a>
        </div>
      </div>

      <div className="glass-panel relative overflow-hidden border-primary-500/20 p-4 dark:border-primary-500/15 sm:p-5">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary-400/15 blur-3xl dark:bg-primary-500/10" />
        <div className="relative space-y-4">
          <div className="flex flex-wrap gap-2 text-xs text-stone-600 dark:text-zinc-300">
            <Badge className="inline-flex items-center gap-1">
              <IconBriefcase className="h-3 w-3 text-amber-500 dark:text-amber-400" />
              {t.yearsExp}
            </Badge>
            <Badge>{t.industries}</Badge>
            <Badge>{t.techAreas}</Badge>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-stone-200/80 bg-stone-50/80 p-3 dark:border-zinc-700/80 dark:bg-zinc-800/50">
              <p className="flex items-center gap-1.5 text-[11px] font-medium text-stone-500 dark:text-zinc-400">
                <IconBriefcase className="h-3.5 w-3.5 text-amber-500 dark:text-amber-400" />
                {t.projectMgmt}
              </p>
              <p className="mt-1 text-sm font-semibold text-stone-800 dark:text-zinc-100">
                Waterfall · SCRUM
              </p>
              <p className="mt-1 text-[11px] text-stone-500 dark:text-zinc-500">{t.projectMgmtDesc}</p>
            </div>
            <div className="rounded-xl border border-stone-200/80 bg-stone-50/80 p-3 dark:border-zinc-700/80 dark:bg-zinc-800/50">
              <p className="flex items-center gap-1.5 text-[11px] font-medium text-stone-500 dark:text-zinc-400">
                <IconCode className="h-3.5 w-3.5 text-emerald-500 dark:text-emerald-400" />
                {t.fullstack}
              </p>
              <p className="mt-1 text-sm font-semibold text-stone-800 dark:text-zinc-100">
                Java · .NET · JavaScript
              </p>
              <p className="mt-1 text-[11px] text-stone-500 dark:text-zinc-500">{t.fullstackDesc}</p>
            </div>
            <div className="rounded-xl border border-stone-200/80 bg-stone-50/80 p-3 dark:border-zinc-700/80 dark:bg-zinc-800/50 sm:col-span-2">
              <p className="text-[11px] font-medium text-stone-500 dark:text-zinc-400">
                {t.cloudDevOps}
              </p>
              <p className="mt-1 text-sm font-semibold text-stone-800 dark:text-zinc-100">
                Docker · CI/CD · Azure
              </p>
              <p className="mt-1 text-[11px] text-stone-500 dark:text-zinc-500">{t.cloudDevOpsDesc}</p>
            </div>
            <div className="rounded-xl border border-stone-200/80 bg-stone-50/80 p-3 dark:border-zinc-700/80 dark:bg-zinc-800/50 sm:col-span-2">
              <p className="text-[11px] font-medium text-stone-500 dark:text-zinc-400">{t.mentorship}</p>
              <p className="mt-1 text-sm font-semibold text-stone-800 dark:text-zinc-100">
                {t.mentorshipSubtitle}
              </p>
              <p className="mt-1 text-[11px] text-stone-500 dark:text-zinc-500">{t.mentorshipDesc}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-[11px] text-stone-500 dark:text-zinc-500">
            <span>{t.tel}: {contact.phone}</span>
            <span>·</span>
            <span>{t.email}: {contact.email}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

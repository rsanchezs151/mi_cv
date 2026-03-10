import { FC } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { IconMail, IconPhone, IconMapPin, IconLinkedIn } from '../ui/Icons';
import { useLanguage } from '../../contexts/LanguageContext';
import { translations } from '../../translations';

type Basics = {
  contact: { phone: string; email: string; linkedin: string };
  location: { city: string; state: string; country: string };
};

type ContactSectionProps = { basics: Basics };

export const ContactSection: FC<ContactSectionProps> = ({ basics }) => {
  const { lang } = useLanguage();
  const t = translations[lang].contact;
  const { contact, location } = basics;

  return (
    <div className="hero-gradient grid gap-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1.6fr)]">
      <Card className="p-5 md:p-6">
        <h3 className="text-sm font-semibold text-stone-800 dark:text-zinc-100 md:text-base">
          {t.whyWorkTogether}
        </h3>
        <p className="mt-2 text-xs text-stone-600 dark:text-zinc-400 md:text-sm">
          {t.whyDesc1}
        </p>
        <p className="mt-3 text-xs text-stone-600 dark:text-zinc-400 md:text-sm">
          {t.whyDesc2}
        </p>
      </Card>

      <Card className="p-5 md:p-6">
        <h3 className="text-sm font-semibold text-stone-800 dark:text-zinc-100 md:text-base">
          {t.directContact}
        </h3>
        <p className="mt-1 text-xs text-stone-500 dark:text-zinc-500 md:text-sm">
          {t.respondQuickly}
        </p>

        <div className="mt-4 space-y-3 text-xs text-stone-700 dark:text-zinc-300 md:text-sm">
          <div className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-2 text-stone-500 dark:text-zinc-500">
              <IconMail className="h-4 w-4 text-rose-500 dark:text-rose-400" />
              {t.email}
            </span>
            <a
              href={`mailto:${contact.email}`}
              className="font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
            >
              {contact.email}
            </a>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-2 text-stone-500 dark:text-zinc-500">
              <IconPhone className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />
              {t.phone}
            </span>
            <span className="font-medium text-stone-800 dark:text-zinc-100">{contact.phone}</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-2 text-stone-500 dark:text-zinc-500">
              <IconMapPin className="h-4 w-4 text-amber-500 dark:text-amber-400" />
              {t.location}
            </span>
            <span className="text-right text-stone-700 dark:text-zinc-300">
              {location.city}, {location.state}, {location.country}
            </span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-2 text-stone-500 dark:text-zinc-500">
              <IconLinkedIn className="h-4 w-4 text-[#0A66C2]" />
              LinkedIn
            </span>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="max-w-[60%] text-right text-xs font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 md:text-sm"
            >
              {t.viewProfile}
            </a>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <a href={`mailto:${contact.email}`}>
            <Button variant="primary" className="inline-flex items-center gap-2 text-xs md:text-sm">
              <IconMail className="h-4 w-4" />
              {t.sendEmail}
            </Button>
          </a>
          <a href={contact.linkedin} target="_blank" rel="noreferrer">
            <Button variant="ghost" className="inline-flex items-center gap-2 text-xs md:text-sm">
              <IconLinkedIn className="h-4 w-4 text-[#0A66C2]" />
              {t.connectLinkedIn}
            </Button>
          </a>
        </div>
      </Card>
    </div>
  );
};

import { useLanguage } from '../../contexts/LanguageContext';
import { translations } from '../../translations';

export const Footer = () => {
  const { lang } = useLanguage();
  const t = translations[lang].footer;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-stone-200/80 bg-stone-100/80 dark:border-zinc-800/80 dark:bg-zinc-950/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-5 text-xs text-stone-500 dark:text-zinc-500 md:flex-row md:items-center md:justify-between md:px-6 lg:px-8">
        <p>&copy; {year} Roberto Carlos Sánchez Sánchez. {t.madeWith}</p>
        <p className="text-[11px] text-stone-400 dark:text-zinc-600">{t.tagline}</p>
      </div>
    </footer>
  );
};

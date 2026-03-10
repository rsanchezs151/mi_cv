import { FC } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { translations } from '../../translations';
import { IconGlobe } from './Icons';

export const LanguageToggle: FC = () => {
  const { lang, setLang } = useLanguage();
  const t = translations[lang].a11y;

  return (
    <div className="flex items-center gap-1 rounded-lg border border-stone-200/80 bg-stone-100/60 p-0.5 dark:border-zinc-700/80 dark:bg-zinc-800/60">
      <span className="hidden px-2 py-1 text-xs text-stone-500 dark:text-zinc-400 sm:inline" aria-hidden>
        <IconGlobe className="inline-block align-middle" />
      </span>
      {(['es', 'en'] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-label={`${t.language}: ${l === 'es' ? 'Español' : 'English'}`}
          className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition sm:px-3 ${
            lang === l
              ? 'bg-primary-500 text-white shadow-sm dark:bg-primary-600'
              : 'text-stone-600 hover:bg-stone-200/80 dark:text-zinc-400 dark:hover:bg-zinc-700/80'
          }`}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
};

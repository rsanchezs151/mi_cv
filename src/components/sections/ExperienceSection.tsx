import { FC } from 'react';
import { TimelineItem } from '../ui/TimelineItem';
import { useLanguage } from '../../contexts/LanguageContext';
import { translations } from '../../translations';

type ExperienceItem = {
  role: string;
  company: string;
  client?: string;
  location?: string;
  start: string;
  end: string;
  highlights: string[];
  technologies?: string[];
};

type ExperienceSectionProps = { experience: ExperienceItem[] };

export const ExperienceSection: FC<ExperienceSectionProps> = ({ experience }) => {
  const { lang } = useLanguage();
  const clientLabel = translations[lang].experience.clientLabel;

  return (
    <div className="hero-gradient relative">
      <div className="timeline-line" />
      <ul className="space-y-0 pl-6">
        {experience.map((item) => (
          <TimelineItem
            key={`${item.company}-${item.client ?? ''}-${item.start}`}
            title={item.role}
            subtitle={
              item.client ? `${item.company} · ${clientLabel}: ${item.client}` : item.company
            }
            period={`${item.start} – ${item.end}`}
            location={item.location}
            technologies={item.technologies}
          >
            <ul className="mt-1 list-disc space-y-1 pl-4">
              {item.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </TimelineItem>
        ))}
      </ul>
    </div>
  );
};

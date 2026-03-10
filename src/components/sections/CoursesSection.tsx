import { FC } from 'react';
import { Card } from '../ui/Card';
import { IconBook } from '../ui/Icons';

type CourseGroup = {
  period: string;
  provider: string;
  topics: string[];
};

type CoursesSectionProps = {
  courses: CourseGroup[];
};

export const CoursesSection: FC<CoursesSectionProps> = ({ courses }) => {
  return (
    <div className="hero-gradient grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {courses.map((group) => (
        <Card key={`${group.period}-${group.provider}`} className="flex flex-col p-5 md:p-6">
          <div className="mb-3 flex items-start gap-2">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-500/10 text-violet-600 dark:bg-violet-400/10 dark:text-violet-400">
              <IconBook className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary-600/90 dark:text-primary-400/90">
                {group.period}
              </p>
              <h3 className="mt-1 text-sm font-semibold text-stone-800 dark:text-zinc-100 md:text-base">
                {group.provider}
              </h3>
            </div>
          </div>
          <ul className="mt-1 list-disc space-y-1 pl-4 text-xs text-stone-600 dark:text-zinc-400 md:text-[13px]">
            {group.topics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
        </Card>
      ))}
    </div>
  );
};

import cvData from '../data/cv.json';
import type { Lang } from '../translations';

export type Resume = (typeof cvData)['es'];

export function useResume(lang: Lang): Resume {
  return cvData[lang] as Resume;
}

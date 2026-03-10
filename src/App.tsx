import { HeroSection } from './components/sections/HeroSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { EducationSection } from './components/sections/EducationSection';
import { CoursesSection } from './components/sections/CoursesSection';
import { ContactSection } from './components/sections/ContactSection';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Section } from './components/layout/Section';
import { useResume } from './hooks/useResume';
import { useScrollPosition } from './hooks/useScrollPosition';
import { useLanguage } from './contexts/LanguageContext';
import { translations } from './translations';

function App() {
  const { lang } = useLanguage();
  const t = translations[lang];
  const resume = useResume(lang);
  const scrollY = useScrollPosition();
  const parallaxOffset1 = scrollY * 0.12;
  const parallaxOffset2 = scrollY * 0.08;



  return (
    <div className="min-h-screen font-sans">
      <div className="fixed inset-0 -z-20 bg-stone-50 dark:bg-zinc-950" />
      <div
        className="pointer-events-none fixed -z-10 opacity-60 dark:opacity-40 parallax-layer"
        style={{ transform: `translateY(${parallaxOffset1}px)` }}
        aria-hidden
      >
        <div className="absolute -left-40 top-20 h-80 w-80 rounded-full bg-primary-300/25 blur-3xl dark:bg-primary-500/15" />
      </div>
      <div
        className="pointer-events-none fixed -z-10 opacity-50 dark:opacity-30 parallax-layer"
        style={{ transform: `translateY(${-parallaxOffset2}px)` }}
        aria-hidden
      >
        <div className="absolute bottom-20 -right-40 h-80 w-80 rounded-full bg-primary-400/20 blur-3xl dark:bg-primary-600/20" />
      </div>

      <Header basics={resume.basics} />

      <main className="mx-auto flex max-w-6xl flex-col gap-12 px-4 pb-20 pt-24 sm:gap-16 sm:pt-28 md:px-6 lg:px-8">
        <HeroSection basics={resume.basics} />

        <Section
          id="experience"
          title={t.sections.experience}
          eyebrow={t.sections.experienceEyebrow}
          icon="briefcase"
        >
          <ExperienceSection experience={resume.experience} />
        </Section>

        <Section id="skills" title={t.sections.skills} eyebrow={t.sections.skillsEyebrow} icon="code">
          <SkillsSection skills={resume.skills} />
        </Section>

        <Section
          id="education"
          title={t.sections.education}
          eyebrow={t.sections.educationEyebrow}
          icon="graduation"
        >
          <EducationSection education={resume.education} />
        </Section>

        <Section
          id="courses"
          title={t.sections.courses}
          eyebrow={t.sections.coursesEyebrow}
          icon="book"
        >
          <CoursesSection courses={resume.coursesAndCertifications} />
        </Section>

        <Section
          id="contact"
          title={t.sections.contact}
          eyebrow={t.sections.contactEyebrow}
          icon="mail"
        >
          <ContactSection basics={resume.basics} />
        </Section>
      </main>

      <Footer />
    </div>
  );
}

export default App;

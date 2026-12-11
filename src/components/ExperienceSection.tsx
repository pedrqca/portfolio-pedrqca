import { experiences } from '../data/data';
import { useLanguage } from '../context/LanguageContext';

export function ExperienceSection() {
  const { lang, t } = useLanguage();

  return (
    <section id="experience" className="section-shell py-20 sm:py-28">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-5 border-b border-line pb-5 sm:mb-12">
        <div>
          <p className="section-kicker">{t.experience.kicker}</p>
          <h2 className="mt-4 font-display text-4xl uppercase leading-none text-paper sm:text-6xl">{t.experience.title}<span className="text-acid">.</span></h2>
        </div>
        <span className="font-mono text-[10px] text-muted">{t.experience.record} / 001</span>
      </div>

      <div className="border-y border-line">
        {experiences.map((experience, index) => (
          (() => {
            const translatedExperience = t.experience.entries[index];
            const period = lang === 'en' ? experience.period.replace('Atual', 'Present') : experience.period;

            return (
          <article key={`${experience.company}-${experience.role}`} className="grid gap-7 py-7 sm:py-9 lg:grid-cols-[190px_1fr] lg:gap-12">
            <div className="flex justify-between gap-4 lg:block">
              <span className="font-mono text-[10px] text-acid">{t.experience.log}_{String(index + 1).padStart(2, '0')}</span>
              <span className="font-mono text-[10px] text-muted">{period}</span>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase text-muted">{translatedExperience?.company ?? experience.company}</p>
              <h3 className="mt-2 font-display text-2xl uppercase leading-tight text-paper sm:text-4xl">{translatedExperience?.role ?? experience.role}</h3>
              <ul className="mt-6 space-y-3">
                {experience.activities.map((activity, activityIndex) => (
                  <li key={activity} className="grid grid-cols-[28px_1fr] gap-2 text-xs leading-6 text-paper/75 sm:text-sm">
                    <span className="font-mono text-acid">&gt;&gt;</span><span>{translatedExperience?.activities[activityIndex] ?? activity}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                {experience.technologies.map((technology) => (
                  <span key={technology} className="border border-line px-2 py-1 font-mono text-[9px] text-muted">{t.stack.skillLabels[technology] ?? technology}</span>
                ))}
              </div>
            </div>
          </article>
            );
          })()
        ))}
      </div>
    </section>
  );
}
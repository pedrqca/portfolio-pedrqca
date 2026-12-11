import { educationList, languages } from '../data/data';
import { useLanguage } from '../context/LanguageContext';

export function AboutSection() {
  const { t } = useLanguage();
  const manifesto = [
    { number: 'A', label: t.about.labels.origin, text: t.personalInfo.bio },
    { number: 'B', label: t.about.labels.formation, text: t.personalInfo.formation },
    { number: 'C', label: t.about.labels.objective, text: t.personalInfo.lookingFor },
    { number: 'D', label: t.about.labels.activity, text: t.personalInfo.activity },
  ];

  return (
    <section id="about" className="border-y border-line bg-[#0d0d0d] py-20 sm:py-28">
      <div className="section-shell">
        <div className="mb-10 border-b border-line pb-5 sm:mb-12">
          <p className="section-kicker">{t.about.kicker}</p>
          <h2 className="mt-4 font-display text-4xl uppercase leading-none text-paper sm:text-6xl">{t.about.title}<span className="text-acid">.</span></h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div className="divide-y divide-line border-y border-line">
            {manifesto.map((item) => (
              <article key={item.number} className="grid gap-3 py-5 sm:grid-cols-[92px_1fr] sm:gap-6 sm:py-6">
                <div className="flex items-center gap-3 font-mono text-[10px] text-acid">
                  <span>[{item.number}]</span><span className="h-px w-5 bg-acid/50" />{item.label}
                </div>
                <p className="text-sm leading-7 text-paper/80">{item.text}</p>
              </article>
            ))}
          </div>

          <aside className="relative border border-dashed border-neutral-600 p-5 sm:p-7">
            <div className="absolute -top-3 left-4 bg-[#0d0d0d] px-2 font-mono text-[9px] text-acid">{t.about.composition}</div>
            <div className="border-b border-line pb-5">
              <p className="font-mono text-[9px] text-muted">{t.about.education} / 0{educationList.length} {t.about.records}</p>
              <div className="mt-4 space-y-4">
                {educationList.map((item) => (
                  <div key={item.institution} className="grid gap-1 sm:grid-cols-[1fr_auto] sm:gap-4">
                    <div>
                      <p className="text-sm font-semibold text-paper">{t.educationDegrees[item.degree] ?? item.degree}</p>
                      <p className="mt-1 text-xs leading-5 text-muted">{item.institution}</p>
                    </div>
                    <span className="font-mono text-[9px] text-acid sm:pt-1">{t.educationPeriods[item.period] ?? item.period}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-5 border-b border-line py-5 sm:grid-cols-2">
              <div>
                <p className="font-mono text-[9px] text-muted">{t.about.languages}</p>
                <ul className="mt-3 space-y-2">
                  {languages.map((language) => <li key={language} className="text-xs text-paper">{t.languageNames[language] ?? language}</li>)}
                </ul>
              </div>
              <div>
                <p className="font-mono text-[9px] text-muted">{t.about.focusAreas}</p>
                <ul className="mt-3 space-y-2">
                  {t.about.interests.map((interest) => <li key={interest} className="font-mono text-[10px] text-acid">+ {interest}</li>)}
                </ul>
              </div>
            </div>
            <p className="pt-4 font-mono text-[9px] text-muted">{t.about.madeInBrazil} / LAT -22.25, LON -45.70</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
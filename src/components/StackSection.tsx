import { skillCategories } from '../data/data';
import { useLanguage } from '../context/LanguageContext';

export function StackSection() {
  const { t } = useLanguage();

  return (
    <section id="stack" className="border-y border-line bg-[#0d0d0d] py-20 sm:py-28">
      <div className="section-shell">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5 border-b border-line pb-5 sm:mb-12">
          <div>
            <p className="section-kicker">{t.stack.kicker}</p>
            <h2 className="mt-4 font-display text-4xl uppercase leading-none text-paper sm:text-6xl">{t.stack.title}<span className="text-acid">.</span></h2>
          </div>
          <span className="font-mono text-[10px] text-muted">{t.stack.inventory}</span>
        </div>

        <div className="grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((group, index) => (
            <article key={group.category} className="min-h-[190px] border-b border-r border-line p-5 transition-colors hover:bg-panel sm:p-6">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[10px] uppercase text-muted">{t.stack.categories[group.category] ?? group.category}</p>
                <span className="font-mono text-[9px] text-acid">CAT_{String(index + 1).padStart(2, '0')}</span>
              </div>
              <div className="mt-6 flex flex-wrap gap-x-3 gap-y-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="border border-line px-2 py-2 text-xs text-paper transition-colors hover:border-acid hover:text-acid">{t.stack.skillLabels[skill] ?? skill}</span>
                ))}
              </div>
            </article>
          ))}
          <div className="flex min-h-[190px] flex-col justify-between border-b border-r border-line bg-acid p-5 text-ink sm:p-6">
            <span className="font-mono text-[10px]">{t.stack.next}</span>
            <p className="font-display text-3xl uppercase leading-none sm:text-4xl">{t.stack.inProgress}<br />{t.stack.alwaysBuilding}<span className="text-paper">.</span></p>
            <span className="font-mono text-[9px]">{t.stack.learnShipRepeat}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
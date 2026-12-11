import { ArrowDown, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { StreetGlobe } from './StreetGlobe';

export function Hero() {
  const { t } = useLanguage();

  return (
    <section id="home" className="relative flex min-h-[720px] flex-col justify-end overflow-hidden border-b border-line pt-[132px] sm:min-h-[820px] lg:min-h-[900px]">
<StreetGlobe className="pointer-events-none absolute -right-[30%] top-[10%] z-0 w-[440px] opacity-30 sm:-right-[12%] sm:w-[560px] sm:opacity-50 lg:-right-[6%] lg:top-[10%] lg:w-[680px] lg:opacity-70 xl:-right-[2%] xl:w-[760px]" />
      <div className="section-shell relative z-10 pb-16 pt-12 sm:pb-20">
        <div className="reveal-up flex flex-wrap items-center gap-x-6 gap-y-3">
          <span className="inline-flex items-center gap-2 border border-acid/50 px-3 py-2 font-mono text-[9px] tracking-normal text-acid sm:text-[10px]">
            <span className="status-pulse h-2 w-2 rounded-full bg-acid" />
            {t.hero.status}
          </span>
          <span className="font-mono text-[9px] text-muted sm:text-[10px]">PORTFOLIO / 2026</span>
        </div>

        <h1 className="reveal-up mt-10 font-display text-[54px] leading-[0.86] tracking-normal text-paper sm:mt-12 sm:text-[96px] lg:text-[144px] xl:text-[176px]">
          <span className="block">PEDRO</span>
          <span className="block text-acid">HENRIQUE</span>
          <span className="block">COSTA<span className="text-acid">.</span></span>
        </h1>

        <div className="mt-9 grid gap-6 border-t border-line pt-5 sm:grid-cols-[1fr_auto] sm:items-end">
          <div>
            <p className="max-w-[620px] text-sm leading-6 text-muted sm:text-base">{t.personalInfo.title}</p>
            <p className="mt-3 flex items-center gap-2 font-mono text-[9px] leading-5 text-paper sm:text-[10px]">
              <MapPin size={13} className="shrink-0 text-acid" />
              22°15&apos;S 45°42&apos;W — {t.personalInfo.location.toUpperCase()}
            </p>
          </div>
          <a href="#projects" className="group inline-flex w-fit items-center gap-3 border border-line px-4 py-3 font-mono text-[10px] text-muted transition-colors hover:border-acid hover:text-acid">
            {t.hero.exploreWork} <ArrowDown size={14} className="transition-transform group-hover:translate-y-1" />
          </a>
        </div>
      </div>

      <div className="marquee overflow-hidden border-y border-line bg-acid py-3 text-ink">
        <div className="marquee-track font-mono text-[11px] font-semibold sm:text-xs" aria-label={t.hero.marquee.trim()}>
          <span className="pr-4">{t.hero.marquee.repeat(2)}</span>
          <span className="pr-4" aria-hidden="true">{t.hero.marquee.repeat(2)}</span>
        </div>
      </div>

      <span className="pointer-events-none absolute right-[4%] top-[25%] hidden select-none font-mono text-[10px] text-muted/40 xl:block">FIG. 001 / PHC</span>
      <span className="pointer-events-none absolute right-[8%] top-[34%] hidden h-[1px] w-20 bg-line xl:block" />
    </section>
  );
}
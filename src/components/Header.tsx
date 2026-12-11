import { ArrowUpRight, Download, Mail } from 'lucide-react';
import { personalInfo } from '../data/data';
import { useLanguage } from '../context/LanguageContext';
import resumeEnUrl from '../data/Resume-Pedro_Henrique_Costa.pdf';
import resumePtUrl from '../data/Currículo-Pedro_Henrique_Costa.pdf';

export function Header() {
  const { lang, setLang, t } = useLanguage();
  const navigation = [
    { number: '01', label: t.navigation.projects, href: '#projects' },
    { number: '02', label: t.navigation.about, href: '#about' },
    { number: '03', label: t.navigation.experience, href: '#experience' },
    { number: '04', label: t.navigation.stack, href: '#stack' },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-ink/95 backdrop-blur-sm">
      <div className="section-shell flex h-[62px] items-center justify-between gap-2 sm:gap-5">
        <a href="#home" className="shrink-0 font-display text-[13px] tracking-normal text-paper sm:text-[15px]" aria-label="PEDRQCA, início">
          PEDRQCA<span className="text-acid">®</span><span className="ml-2 hidden font-mono text-[10px] font-normal text-muted sm:inline">// 2026</span>
        </a>
        <nav aria-label={t.navigation.mainLabel} className="hidden items-center gap-6 lg:flex">
          {navigation.map((item) => (
            <a key={item.number} href={item.href} className="group font-mono text-[10px] text-muted transition-colors hover:text-acid">
              <span className="text-acid">{item.number}.</span> {item.label}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <div role="group" aria-label={t.navigation.resumeDownloads} className="flex items-center gap-1">
            <a href={resumePtUrl} download="Pedro-Henrique-Costa-Curriculo.pdf" aria-label={t.navigation.downloadResumePt} title={t.navigation.downloadResumePt} className="inline-flex min-h-9 items-center gap-1 border border-acid px-1.5 font-mono text-[9px] text-acid transition-colors hover:bg-acid hover:text-ink sm:px-2">
              <Download size={12} /> PT
            </a>
            <a href={resumeEnUrl} download="Pedro-Henrique-Costa-Resume.pdf" aria-label={t.navigation.downloadResumeEn} title={t.navigation.downloadResumeEn} className="inline-flex min-h-9 items-center gap-1 border border-acid px-1.5 font-mono text-[9px] text-acid transition-colors hover:bg-acid hover:text-ink sm:px-2">
              <Download size={12} /> EN
            </a>
          </div>
          <div role="group" aria-label={t.navigation.languageLabel} className="flex border border-line font-mono text-[9px]">
            {(['pt', 'en'] as const).map((language) => (
              <button
                key={language}
                type="button"
                aria-pressed={lang === language}
                onClick={() => setLang(language)}
                className={`min-w-8 px-2 py-2 transition-colors ${lang === language ? 'bg-acid text-ink' : 'text-muted hover:bg-panel hover:text-paper'}`}
              >
                {language.toUpperCase()}
              </button>
            ))}
          </div>
          <a href={`mailto:${personalInfo.email}`} aria-label={t.navigation.contact} className="inline-flex shrink-0 items-center gap-2 border border-paper px-2 py-2 font-mono text-[9px] text-paper transition-colors hover:border-acid hover:bg-acid hover:text-ink sm:px-3 sm:text-[10px]">
            <Mail size={13} className="sm:hidden" />
            <span className="hidden sm:inline">{t.navigation.contact}</span>
            <ArrowUpRight size={13} strokeWidth={2} />
          </a>
        </div>
      </div>
      <nav aria-label={t.navigation.mobileLabel} className="scrollbar-none flex overflow-x-auto border-t border-line px-4 lg:hidden">
        {navigation.map((item) => (
          <a key={item.number} href={item.href} className="shrink-0 px-3 py-3 font-mono text-[9px] text-muted transition-colors hover:text-acid">
            <span className="text-acid">{item.number}.</span> {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
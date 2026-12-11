import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Download, Mail } from 'lucide-react';
import { personalInfo } from '../data/data';
import { useLanguage } from '../context/LanguageContext';
import resumeEnUrl from '../data/Resume-Pedro_Henrique_Costa.pdf';
import resumePtUrl from '../data/Currículo-Pedro_Henrique_Costa.pdf';

export function Header() {
  const { lang, setLang, t } = useLanguage();
  const [isResumeMenuOpen, setIsResumeMenuOpen] = useState(false);
  const resumeMenuRef = useRef<HTMLDivElement>(null);
  const resumeMenuButtonRef = useRef<HTMLButtonElement>(null);
  const navigation = [
    { number: '01', label: t.navigation.projects, href: '#projects' },
    { number: '02', label: t.navigation.about, href: '#about' },
    { number: '03', label: t.navigation.experience, href: '#experience' },
    { number: '04', label: t.navigation.stack, href: '#stack' },
  ];

  useEffect(() => {
    if (!isResumeMenuOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !resumeMenuRef.current?.contains(event.target)) {
        setIsResumeMenuOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsResumeMenuOpen(false);
        resumeMenuButtonRef.current?.focus();
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isResumeMenuOpen]);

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
          <div ref={resumeMenuRef} className="relative">
            <button
              ref={resumeMenuButtonRef}
              type="button"
              aria-expanded={isResumeMenuOpen}
              aria-controls="resume-download-options"
              onClick={() => setIsResumeMenuOpen((isOpen) => !isOpen)}
              className="inline-flex min-h-9 items-center gap-1 border border-acid px-1 font-mono text-[9px] text-acid transition-colors hover:bg-acid hover:text-ink sm:gap-2 sm:px-3 sm:text-[10px]"
            >
              <Download size={13} />
              {t.navigation.resumeButton}
              <ChevronDown size={13} className={`transition-transform ${isResumeMenuOpen ? 'rotate-180' : ''}`} />
            </button>
            {isResumeMenuOpen && (
              <div
                id="resume-download-options"
                role="group"
                aria-label={t.navigation.resumeDownloads}
                className="absolute right-0 top-full z-50 mt-2 grid min-w-52 gap-1 border border-line bg-panel p-2 shadow-xl"
              >
                <a
                  href={resumeEnUrl}
                  download="Pedro-Henrique-Costa-Resume.pdf"
                  onClick={() => setIsResumeMenuOpen(false)}
                  className="inline-flex min-h-10 items-center gap-2 px-3 font-mono text-[10px] text-paper transition-colors hover:bg-acid hover:text-ink"
                >
                  <Download size={13} /> {t.navigation.downloadResumeEn}
                </a>
                <a
                  href={resumePtUrl}
                  download="Pedro-Henrique-Costa-Curriculo.pdf"
                  onClick={() => setIsResumeMenuOpen(false)}
                  className="inline-flex min-h-10 items-center gap-2 px-3 font-mono text-[10px] text-paper transition-colors hover:bg-acid hover:text-ink"
                >
                  <Download size={13} /> {t.navigation.downloadResumePt}
                </a>
              </div>
            )}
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
          <a href={`mailto:${personalInfo.email}`} aria-label={t.navigation.contact} className="inline-flex shrink-0 items-center gap-1 border border-paper px-1 py-2 font-mono text-[9px] text-paper transition-colors hover:border-acid hover:bg-acid hover:text-ink sm:gap-2 sm:px-3 sm:text-[10px]">
            <Mail size={13} className="sm:hidden" />
            <span className="hidden sm:inline">{t.navigation.contact}</span>
            <ArrowUpRight size={13} strokeWidth={2} className="hidden sm:block" />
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
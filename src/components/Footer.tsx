import { ArrowDown, ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { personalInfo } from '../data/data';
import { useLanguage } from '../context/LanguageContext';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="section-shell pb-6 pt-7 sm:pb-8">
      <div className="flex flex-col gap-6 border-t border-line py-6 sm:flex-row sm:items-center sm:justify-between">
        <a href="#home" className="font-display text-sm text-paper">PEDRQCA<span className="text-acid">®</span> <span className="font-mono text-[9px] font-normal text-muted">// 2026</span></a>
        <div className="flex flex-wrap gap-x-5 gap-y-3">
          <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-mono text-[10px] text-muted transition-colors hover:text-acid"><Linkedin size={14} /> LINKEDIN <ArrowUpRight size={11} /></a>
          <a href={personalInfo.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-mono text-[10px] text-muted transition-colors hover:text-acid"><Github size={14} /> GITHUB <ArrowUpRight size={11} /></a>
          <a href="#home" className="inline-flex items-center gap-2 font-mono text-[10px] text-muted transition-colors hover:text-acid"><ArrowDown size={13} className="rotate-180" /> {t.footer.backToTop}</a>
        </div>
      </div>
      <div className="flex flex-col gap-2 border-t border-line pt-4 font-mono text-[8px] uppercase text-muted sm:flex-row sm:justify-between">
        <span>{t.footer.designedAndBuilt} {personalInfo.name.toUpperCase()}</span>
        <span>{t.footer.location}</span>
      </div>
    </footer>
  );
}
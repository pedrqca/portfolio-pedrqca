import { ArrowUpRight, Github } from 'lucide-react';
import type { Project } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface ProjectCardProps {
  project: Project;
  index: number;
  featured?: boolean;
}

export function ProjectCard({ project, index, featured = false }: ProjectCardProps) {
  const { t } = useLanguage();
  const translatedProject = t.projects.entries[project.title];

  return (
    <article className={`group flex h-full flex-col border border-line bg-panel transition-colors hover:border-acid/70 ${featured ? 'lg:grid lg:grid-cols-[1.05fr_0.95fr]' : ''}`}>
      <div className={`relative overflow-hidden bg-[#1a1a1a] ${featured ? 'aspect-[16/10] lg:aspect-auto lg:min-h-[420px]' : 'aspect-[16/10]'}`}>
        <img
          src={project.image}
          alt={`${translatedProject?.title ?? project.title} — ${t.projects.preview}`}
          className="h-full w-full object-cover grayscale transition duration-700 ease-out group-hover:scale-[1.025] group-hover:grayscale-0"
          loading="lazy"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 border border-paper/40 bg-ink/80 px-2 py-1 font-mono text-[9px] text-paper">#{String(index).padStart(2, '0')}</span>
        {featured && (
          <span className="absolute bottom-4 left-4 bg-acid px-2 py-1 font-mono text-[9px] font-semibold text-ink">{t.projects.featured}</span>
        )}
        {project.isFictional && (
          <span className="absolute right-4 top-4 border border-acid bg-ink/85 px-2 py-1 font-mono text-[9px] text-acid">{t.projects.fictional}</span>
        )}
      </div>

      <div className={`flex flex-1 flex-col p-5 sm:p-7 ${featured ? 'lg:p-8' : ''}`}>
        <div className="flex items-start justify-between gap-4">
          <h3 className={`font-display uppercase leading-[0.95] text-paper transition-colors group-hover:text-acid ${featured ? 'text-3xl sm:text-5xl' : 'text-2xl sm:text-3xl'}`}>{translatedProject?.title ?? project.title}</h3>
          <span className="shrink-0 pt-1 font-mono text-[9px] text-muted">/{String(index).padStart(2, '0')}</span>
        </div>
        <p className={`mt-4 text-xs leading-6 text-muted sm:text-sm ${featured ? 'max-w-[620px]' : ''}`}>{translatedProject?.description ?? project.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span key={technology} className="border border-line px-2 py-1 font-mono text-[9px] text-muted">{technology}</span>
          ))}
        </div>
        <div className="mt-auto flex flex-wrap gap-3 border-t border-line pt-5 mt-6">
          <a href={project.demoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-acid px-3 py-2 font-mono text-[9px] font-semibold text-ink transition-colors hover:bg-paper">
            {t.projects.demo} <ArrowUpRight size={13} />
          </a>
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border border-line px-3 py-2 font-mono text-[9px] text-paper transition-colors hover:border-acid hover:text-acid">
              <Github size={13} /> {t.projects.source} <ArrowUpRight size={12} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
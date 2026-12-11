import { projects } from '../data/data';
import { useLanguage } from '../context/LanguageContext';
import { ProjectCard } from './ProjectCard';

export function ProjectsSection() {
  const { t } = useLanguage();
  const featuredProject = projects.find((project) => project.isFeatured);
  const otherProjects = projects.filter((project) => !project.isFeatured);
  const featuredIndex = projects.indexOf(featuredProject!);

  return (
    <section id="projects" className="section-shell py-20 sm:py-28">
      <div className="mb-9 flex flex-wrap items-end justify-between gap-5 border-b border-line pb-5 sm:mb-12">
        <div>
          <p className="section-kicker">{t.projects.kicker}</p>
          <h2 className="mt-4 font-display text-4xl uppercase leading-none text-paper sm:text-6xl">{t.projects.title}<span className="text-acid">.</span></h2>
        </div>
        <span className="font-mono text-[10px] text-muted">{String(projects.length).padStart(2, '0')} {t.projects.countSuffix} / {t.projects.curatedWork}</span>
      </div>

      {featuredProject && <ProjectCard project={featuredProject} index={featuredIndex + 1} featured />}

      <div className="mt-5 grid gap-5 md:grid-cols-2">
        {otherProjects.map((project) => (
          <ProjectCard key={project.title} project={project} index={projects.indexOf(project) + 1} />
        ))}
      </div>
    </section>
  );
}
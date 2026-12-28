import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { caseStudies, type CaseStudy } from '../components/data/caseStudiesData';
import { useCategoryFilter } from '../components/hooks/useCategoryFilter';
import ProjectGallery from '../components/projectGallery';
import { CtaBanner, FilterTabs, PageHeader } from '../components/ui';

interface ProjectCardProps {
  project: CaseStudy;
  wide: boolean;
  onOpen: () => void;
}

const ProjectCard = ({ project, wide, onOpen }: ProjectCardProps) => (
  <article
    className={`relative overflow-hidden rounded-lg border border-line bg-card shadow-card transition-shadow hover:shadow-raised ${
      wide ? 'md:col-span-2 md:grid md:grid-cols-[1.4fr_1fr]' : ''
    }`}
  >
    <img
      src={project.cover}
      alt={project.coverAlt}
      loading="lazy"
      className={`h-60 w-full object-cover ${wide ? 'md:h-full md:min-h-80' : ''}`}
    />
    <div className={`p-6 ${wide ? 'md:self-center md:p-9' : ''}`}>
      <p className="text-[13px] text-muted">
        <span className="font-semibold text-accent">{project.sector}</span> · {project.images.length} photos
      </p>
      <h2 className={`mt-2 leading-snug font-semibold tracking-tight ${wide ? 'text-2xl md:text-[28px]' : 'text-[21px]'}`}>
        {project.title}
      </h2>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">{project.desc}</p>
      {/* The ::after layer makes the whole card clickable. */}
      <button
        type="button"
        onClick={onOpen}
        aria-label={`View photos: ${project.title}`}
        className="mt-2 inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-accent after:absolute after:inset-0 hover:underline"
      >
        View photos <ArrowRight size={16} aria-hidden />
      </button>
    </div>
  </article>
);

const Projects = () => {
  const [active, setActive] = useCategoryFilter();
  const [openProject, setOpenProject] = useState<CaseStudy | null>(null);
  const projects = active === 'All' ? caseStudies : caseStudies.filter((p) => p.sector === active);

  // The first project leads at full width; a leftover last card fills its row.
  const isWide = (index: number) => index === 0 || (index === projects.length - 1 && index % 2 === 1);

  return (
    <>
      <Helmet>
        <title>Engineering Projects in Uganda | Hexon Technical Portfolio</title>
        <meta name="description" content="View our completed solar installations, biometric security setups, and electrical auditing projects across Kampala, Wakiso, and Entebbe." />
        <meta property="og:title" content="Hexon Technical Projects | Proven Engineering Experience" />
        <meta property="og:description" content="View our portfolio of solar, electrical, and security installations across Uganda." />
        <link rel="canonical" href="https://hexontechnicalservices.com/projects" />
      </Helmet>

      <PageHeader title="Projects">
        Completed work across Uganda, from hospital solar to community water supply.
      </PageHeader>

      <div className="container-page pt-6 pb-14 md:pb-20">
        <FilterTabs label="Filter projects" active={active} onChange={setActive} />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              wide={isWide(index)}
              onOpen={() => setOpenProject(project)}
            />
          ))}
        </div>
      </div>

      <CtaBanner />

      {openProject && <ProjectGallery project={openProject} onClose={() => setOpenProject(null)} />}
    </>
  );
};

export default Projects;

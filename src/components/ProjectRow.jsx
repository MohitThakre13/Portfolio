function ProjectRow({ project, number }) {
  const tech = project.tech.join(" · ");

  if (!project.featured) {
    return (
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex flex-wrap items-baseline gap-x-10 gap-y-3 border-b border-line py-8"
      >
        <span className="w-12 font-display text-lime">{number}</span>
        <span className="flex-[1_1_360px] font-display text-[32px] font-bold group-hover:text-lime">
          {project.title}
        </span>
        <span className="flex-[0_1_300px] text-[15px] text-muted">
          {project.summary} · {tech}
        </span>
        <span aria-hidden="true" className="text-2xl group-hover:text-lime">↗</span>
      </a>
    );
  }

  return (
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-wrap gap-x-12 gap-y-8 border-b border-line py-10"
    >
      <div className="flex flex-[1_1_420px] flex-col gap-4">
        <span className="font-display text-lime">{number}</span>
        <span className="font-display text-5xl font-bold leading-none tracking-[-0.02em] group-hover:text-lime">
          {project.title}
        </span>
        <span className="text-[17px] leading-[1.55] text-body">{project.summary}</span>
        <span className="text-sm text-muted">{tech}</span>
        <span className="font-semibold group-hover:text-lime">View project ↗</span>
      </div>
      <div className="flex aspect-[16/10] flex-[1_1_460px] items-center justify-center rounded-md bg-panel text-sm text-muted">
        Project screenshot
      </div>
    </a>
  );
}

export default ProjectRow;
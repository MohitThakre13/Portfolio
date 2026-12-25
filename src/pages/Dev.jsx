import { projects } from "../data/projects.js"
import ProjectRow from "../components/ProjectRow.jsx"
import {Link} from "react-router"
import BigLink from "../components/BigLink.jsx";
import ResumeMenu from "../components/ResumeMenu.jsx";

const stack = [
  { label: "Languages", items: ["JavaScript", "Python", "SQL"] },
  { label: "Frameworks", items: ["React", "Node.js"] },
  { label: "Tools", items: ["Git", "Tailwind", "Figma"] },
];

const experience = [
  {
    years: "2024 – Now",
    role: "Software Engineer",
    org: "Company",
    impact: "One line on what you achieved.",
  },
  {
    years: "2020 – 2024",
    role: "B.Tech, Computer Science",
    org: "College",
    impact: "One line on a highlight.",
  },
];

function Dev() {
  return (
    <>
      <section className="border-b border-line pt-18 pb-16">
        <p className="mb-6 font-display text-lg text-lime">01 — Engineering</p>
        <h1 className="max-w-[1000px] font-display text-[length:clamp(44px,9vw,88px)] font-bold leading-[0.98] tracking-[-0.035em]">
          Software engineer who ships clean, fast products.
        </h1>
        <div className="mt-10 flex flex-wrap items-end justify-between gap-8">
          <p className="flex-[0_1_690px] text-lg leading-[1.55] text-body">
            Forward Deployed Engineer (FDE) at Accenture, specialising in
            AI-powered applications, full-stack development, and solving
            real-world problems. Looking to grow with an innovative team focused
            on AI, engineering, and impactful solutions.
          </p>
          <div className="flex flex-wrap gap-3">
            <ResumeMenu />
            <a
              href="https://github.com/MohitThakre13"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-edge px-[22px] py-3.5 font-semibold hover:text-lime"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </section>
      <section aria-labelledby="projects" className="pt-14">
        <h2
          id="projects"
          className="mb-2 text-sm font-semibold uppercase tracking-[0.08em] text-muted"
        >
          Selected projects
        </h2>
        {projects.map((project, index) => (
          <ProjectRow
            key={project.id}
            project={project}
            number={`P/${String(index + 1).padStart(2, "0")}`}
          />
        ))}
      </section>
      <section className="flex flex-wrap gap-x-20 gap-y-12 py-18">
        <div className="flex-[1_1_340px]">
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-[0.08em] text-muted">
            Stack
          </h2>
          {stack.map((group) => (
            <div
              key={group.label}
              className="flex justify-between gap-4 border-b border-line py-[18px] text-[17px]"
            >
              <span className="text-muted">{group.label}</span>
              <span className="text-right">{group.items.join(" · ")}</span>
            </div>
          ))}
        </div>

        <div className="flex-[1_1_460px]">
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-[0.08em] text-muted">
            Experience
          </h2>
          {experience.map((job) => (
            <div
              key={job.years + job.role}
              className="flex flex-wrap gap-x-6 gap-y-1.5 border-b border-line py-[18px]"
            >
              <span className="w-[120px] text-[15px] text-muted">
                {job.years}
              </span>
              <div className="flex-[1_1_260px]">
                <div className="text-[17px] font-semibold">
                  {job.role} · {job.org}
                </div>
                <div className="mt-1.5 text-[15px] leading-normal text-body">
                  {job.impact}
                </div>
              </div>
            </div>
          ))}
          <Link
            to="/journey"
            className="mt-5 inline-block font-semibold text-lime"
          >
            See full journey ↗
          </Link>
        </div>
      </section>
      <BigLink to="/contact">Hiring? Let's talk.</BigLink>
    </>
  );
}

export default Dev;

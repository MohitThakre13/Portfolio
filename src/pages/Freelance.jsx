import { Link } from "react-router";
import PageHero from "../components/PageHero.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import { clientWork } from "../data/projects.js";
import BigLink from "../components/BigLink.jsx";

const testimonials = [
  {
    quote: "[Client quote — one or two sentences about working with you.]",
    name: "[Client name], [Role, Company]",
  },
  {
    quote: "[Another client quote.]",
    name: "[Client name], [Role, Company]",
  },
];

const steps = [
  {
    title: "Discover",
    desc: "A call to understand your goals, budget and timeline.",
  },
  { title: "Design", desc: "Wireframes and a clear scope you sign off on." },
  { title: "Build", desc: "Weekly updates and a live preview link." },
  { title: "Launch", desc: "Deploy, hand-over and 2 weeks of support." },
];

const services = [
  {
    title: "Websites",
    desc: "Business sites and landing pages that load fast and are easy to update.",
  },
  {
    title: "Web apps",
    desc: "Dashboards, booking systems, internal tools — built around how you work.",
  },
  {
    title: "Redesigns",
    desc: "Modernise an old site: faster, mobile-friendly and easier to manage.",
  },
];

function Freelance() {
  return (
    <>
      <PageHero
        label="02 — Freelance"
        aside={
          <span className="inline-flex items-center gap-2.5 text-body">
            <span aria-hidden="true" className="size-2 rounded-full bg-lime" />
            Taking projects for January
          </span>
        }
        title="Websites & apps, from idea to launch."
        intro="Who you help, and what they get."
      >
        <Link
          to="/contact"
          className="rounded-full bg-lime px-[22px] py-3.5 font-semibold text-ink"
        >
          Start a project
        </Link>
        <a
          href="#work"
          className="rounded-full border border-edge px-[22px] py-3.5 font-semibold hover:text-lime"
        >
          See client work
        </a>
      </PageHero>

      <section aria-labelledby="services" className="pt-14">
        <SectionTitle id="services">Services</SectionTitle>
        {services.map((service, index) => (
          <div
            key={service.title}
            className="flex flex-wrap items-baseline gap-x-10 gap-y-3 border-b border-line py-8"
          >
            <span className="w-12 font-display text-lime">
              S/{String(index + 1).padStart(2, "0")}
            </span>
            <span className="flex-[1_1_360px] font-display text-[44px] font-bold leading-none">
              {service.title}
            </span>
            <span className="flex-[0_1_380px] leading-normal text-body">
              {service.desc}
            </span>
          </div>
        ))}
      </section>

      <section id="work" aria-labelledby="work-title" className="pt-18">
        <SectionTitle id="work-title">Client work</SectionTitle>
        {clientWork.map((item) => (
          <article
            key={item.id}
            className="flex flex-col gap-6 border-b border-line py-12"
          >
            <div className="flex aspect-[21/9] items-center justify-center rounded-md bg-panel text-sm text-muted">
              Client project screenshot
            </div>
            <div className="flex flex-wrap gap-x-12 gap-y-4">
              <div className="flex-[1_1_340px]">
                <div className="text-sm text-muted">{item.client}</div>
                <div className="mt-2 font-display text-[40px] font-bold leading-[1.05]">
                  {item.title}
                </div>
              </div>
              <div className="flex-[1_1_260px]">
                <div className="text-sm text-muted">Problem</div>
                <p className="mt-2 leading-normal">{item.problem}</p>
              </div>
              <div className="flex-[1_1_260px]">
                <div className="text-sm text-lime">Result</div>
                <p className="mt-2 leading-normal">{item.result}</p>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section aria-labelledby="process" className="py-18">
        <SectionTitle id="process">How we'll work</SectionTitle>
        <ol className="mt-6 flex flex-wrap gap-8">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className={`flex flex-[1_1_220px] flex-col gap-2.5 border-t pt-5 ${
                index === 0 ? "border-lime" : "border-edge"
              }`}
            >
              <span className="font-display text-[28px] font-bold">
                {step.title}
              </span>
              <span className="text-[15px] leading-normal text-body">
                {step.desc}
              </span>
            </li>
          ))}
        </ol>
      </section>

      {testimonials.length > 0 && (
        <section
          aria-label="Testimonials"
          className="border-t border-line py-16"
        >
          <div className="flex flex-col gap-14">
            {testimonials.map((t) => (
              <figure key={t.name + t.quote} className="max-w-[900px]">
                <blockquote className="font-display text-[length:clamp(26px,4vw,40px)] font-medium leading-[1.2] tracking-[-0.01em]">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-5 text-[15px] text-muted">
                  — {t.name}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <BigLink to="/contact">Have a project? Let's build it.</BigLink>
    </>
  );
}

export default Freelance;

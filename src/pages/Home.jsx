import Footer from "../components/Footer";
import avatarLeaning from "../assets/avatar-leaning.webp";
import avatarRound from "../assets/avatar-round.webp";
import { Link } from "react-router";

const sections = [
  {
    to: "/dev",
    num: "01",
    title: "Engineering",
    desc: "For recruiters — projects, stack, resume.",
  },
  {
    to: "/freelance",
    num: "02",
    title: "Freelance",
    desc: "For clients — services, results, how we work.",
  },
  {
    to: "/creative",
    num: "03",
    title: "Creative",
    desc: "For everyone — art, videos and writing.",
  },
];

function Home() {
  return (
    <>
      <section className="text-[clamp(52px,13vw,120px)] md:text-[clamp(64px,9vw,120px)] pt-10 pb-14 md:pt-[1.9em] md:min-h-[6.5em]">
        <Link
          to="/about"
          aria-label="About Me"
          className="mb-7 size-40 block md:hidden"
        >
          <img
            src={avatarRound}
            alt="Mohit's profile picture"
            className="size-full"
          />
        </Link>
        <div className="relative w-fit">
          <Link
            to="/about"
            aria-label="About Me"
            className="absolute top-[-1.5em] left-[calc(100%_-_0.35em)] hidden w-[2.43em] md:block"
          >
            <img
              src={avatarLeaning}
              alt="Mohit leaning on his name."
              className="w-full"
            />
          </Link>

          <h1 className="font-display font-bold leading-[0.95] tracking-[-0.04em]">
            Mohit Thakre
          </h1>
          <p className="mt-7 w-0 min-w-full text-xl leading-[1.55] text-body">
            Software engineer by day, freelancer by project, creator by habit.
            Three sides of the same person — choose one below.
          </p>
        </div>
      </section>

      <nav aria-label="Sections" className="border-t border-line">
        {sections.map((s) => (
          <Link
            key={s.to}
            to={s.to}
            className="group flex flex-wrap items-baseline gap-x-10 gap-y-3 border-b border-line py-9"
          >
            <span className="w-12 font-display text-lg text-lime">{s.num}</span>
            <span className="flex-[1_1_420px] font-display text-[clamp(40px,9vw,60px)] font-bold leading-none tracking-[-0.02em] group-hover:text-lime">
              {s.title}
            </span>
            <span className="flex-[0_1_300px] text-muted">{s.desc}</span>
            <span
              aria-hidden="true"
              className="text-[32px] group-hover:text-lime"
            >
              ↗
            </span>
          </Link>
        ))}
      </nav>

      <Footer />
    </>
  );
}

export default Home;

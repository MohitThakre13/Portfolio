import { Link } from "react-router";

function BigLink({ to, children }) {
  return (
    <Link
      to={to}
      className="group flex flex-wrap items-baseline justify-between gap-4 border-t border-line pt-14 pb-18"
    >
      <span className="font-display text-[length:clamp(40px,7vw,72px)] font-bold leading-none tracking-[-0.03em] group-hover:text-lime">
        {children}
      </span>
      <span aria-hidden="true" className="text-[56px] text-lime">↗</span>
    </Link>
  );
}

export default BigLink;
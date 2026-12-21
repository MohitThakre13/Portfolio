import { Link, NavLink, useLocation } from "react-router";

const links = [
  { to: "/dev", label: "01 Engineering" },
  { to: "/freelance", label: "02 Freelance" },
  { to: "/creative", label: "03 Creative" },
  { to: "/about", label: "About" },
  { to: "/journey", label: "Journey" },
  { to: "/contact", label: "Contact" },
];

function Header() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const visibleLinks = isHome ? links.slice(3) : links;

  return (
    <header className="flex flex-wrap items-center justify-between gap-4 text-sm py-7">
      {isHome ? (
        <span className="text-muted">Portfolio &mdash; {new Date().getFullYear()}</span>
      ) : (
        <Link to="/" className="font-display text-lg font-bold hover:text-lime">
          Mohit Thakre
        </Link>
      )}

      <nav className="flex flex-wrap gap-x-7 gap-y-3" aria-label="Main">
        {visibleLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              isActive ? "text-lime" : "hover:text-lime"
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

export default Header;

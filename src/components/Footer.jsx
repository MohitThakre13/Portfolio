const socials = [
  { href: "https://github.com/MohitThakre13", label: "GitHub" },
  { href: "https://www.linkedin.com/in/mohit-jitlal-thakre-362254253/", label: "LinkedIn" },
  { href: "https://www.instagram.com/mohit_thakre13/", label: "Instagram" },
];

function Footer() {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-4 text-sm py-12">
      <span className="text-muted">Currently: Taking freelance projects</span>
      <nav aria-label="Socials" className="flex flex-wrap gap-6 gap-y-3">
        {socials.map((social) => (
          <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className="hover:text-lime">
            {social.label}
          </a>
        ))}
      </nav>
    </footer>
  );
}

export default Footer;

function SectionTitle({ id, children }) {
  return (
    <h2 id={id} className="mb-2 text-sm font-semibold uppercase tracking-[0.08em] text-muted">
      {children}
    </h2>
  );
}

export default SectionTitle;
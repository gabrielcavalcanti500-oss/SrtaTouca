export function PageHero({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: string;
  lead: string;
}) {
  return (
    <section className="page-hero">
      <div className="container">
        <p className="eyebrow">
          <span className="eyebrow-line" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1 className="page-title">{title}</h1>
        <p className="page-lead">{lead}</p>
      </div>
    </section>
  );
}

/** Bandeau de titre de page, gris clair ou pêche. */
export default function PageBanner({
  titre,
  crumbs,
  peach = false,
}: {
  titre: string;
  crumbs?: string;
  peach?: boolean;
}) {
  return (
    <>
      <div style={{ height: 'var(--header-h)' }} />
      <section className={`page-banner${peach ? ' page-banner--peach' : ''}`}>
        <div className="wrap">
          <h1>{titre}</h1>
          {crumbs ? <span className="crumbs">{crumbs}</span> : null}
        </div>
      </section>
    </>
  );
}
